import { Link, router, usePage } from '@inertiajs/react';
import { Heart, ShoppingBag } from 'lucide-react';
import { money, useCart } from '@/lib/cart';
import { login } from '@/routes';
import { show } from '@/routes/shop';
import { toggle } from '@/routes/wishlist';
import type { Product } from '@/types';

export default function ProductCard({ product }: { product: Product }) {
    const cart = useCart();
    const { auth, settings } = usePage().props;
    const onSale =
        product.sale_price !== null && product.sale_price < product.price;

    const toggleWishlist = () => {
        if (!auth.user) {
            router.visit(login());

            return;
        }

        router.post(
            toggle().url,
            { product_id: product.id },
            { preserveScroll: true },
        );
    };

    return (
        <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition hover:shadow-xl hover:shadow-ink/5">
            <Link
                href={show(product.slug)}
                className="relative block aspect-square overflow-hidden bg-paper-dim"
            >
                {product.image && (
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                )}
                {onSale && (
                    <span className="absolute top-3 left-3 rounded-full bg-sand px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
                        PROMO
                    </span>
                )}
            </Link>

            <button
                onClick={toggleWishlist}
                aria-label="Adicionar à lista de desejos"
                className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:bg-coral hover:text-white"
            >
                <Heart size={16} />
            </button>

            <div className="flex flex-1 flex-col gap-1 p-4">
                {product.category && (
                    <span className="font-mono text-[11px] tracking-wider text-ink-mute uppercase">
                        {product.category.name}
                    </span>
                )}
                <Link
                    href={show(product.slug)}
                    className="line-clamp-2 leading-snug font-semibold hover:text-coral"
                >
                    {product.name}
                </Link>
                <div className="mt-auto flex items-center justify-between pt-2">
                    <div>
                        <p className="font-display text-lg font-bold">
                            {money(product.final_price, settings.currency)}
                        </p>
                        {onSale && (
                            <p className="text-xs text-ink-mute line-through">
                                {money(product.price, settings.currency)}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={() => cart.add(product)}
                        aria-label={`Adicionar ${product.name} ao carrinho`}
                        className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition hover:bg-coral"
                    >
                        <ShoppingBag size={16} />
                    </button>
                </div>
            </div>
        </article>
    );
}
