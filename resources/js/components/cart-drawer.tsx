import { Link, usePage } from '@inertiajs/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { money, useCart } from '@/lib/cart';
import { checkout, shop } from '@/routes';

export default function CartDrawer() {
    const cart = useCart();
    const { settings } = usePage().props;

    return (
        <>
            {cart.open && (
                <div
                    className="fixed inset-0 z-50 bg-ink/50"
                    onClick={() => cart.setOpen(false)}
                />
            )}

            <aside
                className={`fixed top-0 right-0 z-60 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
                    cart.open ? 'translate-x-0' : 'translate-x-full'
                }`}
                aria-label="Carrinho de compras"
            >
                <header className="flex items-center justify-between border-b border-ink/10 p-5">
                    <h2 className="font-display text-lg font-bold">
                        O seu carrinho ({cart.count})
                    </h2>
                    <button
                        onClick={() => cart.setOpen(false)}
                        aria-label="Fechar carrinho"
                        className="rounded-full p-2 hover:bg-ink/5"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto p-5">
                    {cart.items.length === 0 ? (
                        <div className="grid h-full place-items-center text-center">
                            <div>
                                <ShoppingBag
                                    className="mx-auto mb-3 text-ink-mute"
                                    size={40}
                                />
                                <p className="font-semibold">
                                    O carrinho está vazio
                                </p>
                                <p className="mb-4 text-sm text-ink-mute">
                                    Adicione produtos da loja para começar.
                                </p>
                                <Link
                                    href={shop()}
                                    onClick={() => cart.setOpen(false)}
                                    className="btn-ink"
                                >
                                    Ir para a loja
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {cart.items.map((item) => (
                                <li key={item.id} className="flex gap-3">
                                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-paper-dim">
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt=""
                                                className="h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col">
                                        <p className="line-clamp-2 text-sm font-semibold">
                                            {item.name}
                                        </p>
                                        <p className="text-sm text-ink-mute">
                                            {money(
                                                item.price,
                                                settings.currency,
                                            )}
                                        </p>
                                        <div className="mt-auto flex items-center justify-between">
                                            <div className="flex items-center gap-2 rounded-full border border-ink/15">
                                                <button
                                                    onClick={() =>
                                                        cart.setQty(
                                                            item.id,
                                                            item.qty - 1,
                                                        )
                                                    }
                                                    aria-label="Diminuir"
                                                    className="p-1.5"
                                                >
                                                    <Minus size={13} />
                                                </button>
                                                <span className="w-5 text-center text-sm font-semibold">
                                                    {item.qty}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        cart.setQty(
                                                            item.id,
                                                            item.qty + 1,
                                                        )
                                                    }
                                                    aria-label="Aumentar"
                                                    className="p-1.5"
                                                >
                                                    <Plus size={13} />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    cart.remove(item.id)
                                                }
                                                aria-label="Remover"
                                                className="p-1.5 text-ink-mute hover:text-coral"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {cart.items.length > 0 && (
                    <footer className="border-t border-ink/10 p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm text-ink-mute">
                                Subtotal
                            </span>
                            <span className="font-display text-xl font-bold">
                                {money(cart.subtotal, settings.currency)}
                            </span>
                        </div>
                        <Link
                            href={checkout()}
                            onClick={() => cart.setOpen(false)}
                            className="btn-coral w-full"
                        >
                            Finalizar encomenda
                        </Link>
                    </footer>
                )}
            </aside>
        </>
    );
}
