import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import type { ReactNode } from 'react';
import type { Product } from '@/types';

const STORAGE_KEY = 'lifei_cart';

export type CartItem = {
    id: number;
    name: string;
    price: number;
    image: string | null;
    slug: string;
    qty: number;
};

type Cart = {
    items: CartItem[];
    open: boolean;
    count: number;
    subtotal: number;
    setOpen: (open: boolean) => void;
    add: (product: Product, qty?: number) => void;
    setQty: (id: number, qty: number) => void;
    remove: (id: number) => void;
    clear: () => void;
};

const CartContext = createContext<Cart | null>(null);

function readStoredItems(): CartItem[] {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        return (
            (JSON.parse(
                localStorage.getItem(STORAGE_KEY) ?? '[]',
            ) as CartItem[]) || []
        );
    } catch {
        return [];
    }
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>(readStoredItems);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const add = useCallback((product: Product, qty = 1) => {
        setItems((previous) => {
            const found = previous.find((item) => item.id === product.id);

            if (found) {
                return previous.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + qty }
                        : item,
                );
            }

            return [
                ...previous,
                {
                    id: product.id,
                    name: product.name,
                    price: product.final_price,
                    image: product.image,
                    slug: product.slug,
                    qty,
                },
            ];
        });

        setOpen(true);
    }, []);

    const setQty = useCallback((id: number, qty: number) => {
        setItems((previous) =>
            qty <= 0
                ? previous.filter((item) => item.id !== id)
                : previous.map((item) =>
                      item.id === id ? { ...item, qty } : item,
                  ),
        );
    }, []);

    const remove = useCallback((id: number) => {
        setItems((previous) => previous.filter((item) => item.id !== id));
    }, []);

    const clear = useCallback(() => setItems([]), []);

    const cart = useMemo<Cart>(
        () => ({
            items,
            open,
            setOpen,
            count: items.reduce((total, item) => total + item.qty, 0),
            subtotal: items.reduce(
                (total, item) => total + item.price * item.qty,
                0,
            ),
            add,
            setQty,
            remove,
            clear,
        }),
        [items, open, add, setQty, remove, clear],
    );

    return <CartContext value={cart}>{children}</CartContext>;
}

export function useCart(): Cart {
    const cart = useContext(CartContext);

    if (!cart) {
        throw new Error('useCart must be used within a CartProvider.');
    }

    return cart;
}

/** Format a value as Mozambican currency, e.g. "1 250,00 MT". */
export function money(value: number, currency = 'MT'): string {
    const amount = Number(value).toLocaleString('pt-MZ', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return `${amount} ${currency}`;
}
