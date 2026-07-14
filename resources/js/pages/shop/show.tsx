import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ChevronRight,
    Heart,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingBag,
    Truck,
} from 'lucide-react';
import { useState } from 'react';
import ProductCard from '@/components/product-card';
import PublicLayout from '@/layouts/public-layout';
import { money, useCart } from '@/lib/cart';
import { home, login, shop } from '@/routes';
import { toggle } from '@/routes/wishlist';
import type { Product } from '@/types';

type ShopShowProps = {
    product: Product;
    related: Product[];
};

export default function ShopShow({ product, related }: ShopShowProps) {
    const cart = useCart();
    const { auth, settings } = usePage().props;
    const [qty, setQty] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const images = product.images?.length ? product.images : [];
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
        <PublicLayout>
            <Head title={product.name} />

            <div className="container-x py-10">
                <nav
                    className="mb-8 flex items-center gap-1.5 text-sm text-ink-mute"
                    aria-label="Breadcrumb"
                >
                    <Link href={home()} className="hover:text-ink">
                        Início
                    </Link>
                    <ChevronRight size={13} />
                    <Link href={shop()} className="hover:text-ink">
                        Shop
                    </Link>
                    <ChevronRight size={13} />
                    <span className="truncate font-semibold text-ink">
                        {product.name}
                    </span>
                </nav>

                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-dim">
                            {images[selectedImage] && (
                                <img
                                    src={images[selectedImage]}
                                    alt={product.name}
                                    className="aspect-square w-full object-cover"
                                />
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="mt-3 flex gap-3">
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        aria-label={`Ver imagem ${index + 1}`}
                                        className={`h-20 w-20 overflow-hidden rounded-xl border-2 ${
                                            index === selectedImage
                                                ? 'border-coral'
                                                : 'border-transparent'
                                        }`}
                                    >
                                        <img
                                            src={image}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        {product.category && (
                            <p className="eyebrow mb-2">
                                {product.category.name}
                            </p>
                        )}
                        <h1 className="h-display text-3xl sm:text-4xl">
                            {product.name}
                        </h1>

                        <div className="mt-4 flex items-baseline gap-3">
                            <p className="font-display text-3xl font-black text-coral">
                                {money(product.final_price, settings.currency)}
                            </p>
                            {onSale && (
                                <p className="text-lg text-ink-mute line-through">
                                    {money(product.price, settings.currency)}
                                </p>
                            )}
                        </div>

                        {product.description && (
                            <p className="mt-5 text-ink-mute">
                                {product.description}
                            </p>
                        )}

                        <dl className="mt-5 space-y-1 font-mono text-xs text-ink-mute">
                            {product.sku && (
                                <div className="flex gap-2">
                                    <dt>SKU:</dt>
                                    <dd>{product.sku}</dd>
                                </div>
                            )}
                            {product.brand && (
                                <div className="flex gap-2">
                                    <dt>Marca:</dt>
                                    <dd>{product.brand.name}</dd>
                                </div>
                            )}
                            <div className="flex gap-2">
                                <dt>Stock:</dt>
                                <dd>
                                    {product.stock > 0
                                        ? `${product.stock} disponíveis`
                                        : 'Sob encomenda'}
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-3 rounded-full border-2 border-ink/15 px-2">
                                <button
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    aria-label="Diminuir quantidade"
                                    className="p-2.5"
                                >
                                    <Minus size={15} />
                                </button>
                                <span className="w-6 text-center font-bold">
                                    {qty}
                                </span>
                                <button
                                    onClick={() => setQty(qty + 1)}
                                    aria-label="Aumentar quantidade"
                                    className="p-2.5"
                                >
                                    <Plus size={15} />
                                </button>
                            </div>

                            <button
                                onClick={() => cart.add(product, qty)}
                                className="btn-coral flex-1 sm:flex-none"
                            >
                                <ShoppingBag size={16} /> Adicionar ao carrinho
                            </button>

                            <button
                                onClick={toggleWishlist}
                                aria-label="Lista de desejos"
                                className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink/15 transition hover:border-coral hover:text-coral"
                            >
                                <Heart size={18} />
                            </button>
                        </div>

                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                            <span className="flex items-center gap-2.5 rounded-xl bg-paper-dim px-4 py-3 text-sm">
                                <Truck size={17} className="text-sky-dark" />{' '}
                                Entrega em Maputo
                            </span>
                            <span className="flex items-center gap-2.5 rounded-xl bg-paper-dim px-4 py-3 text-sm">
                                <ShieldCheck
                                    size={17}
                                    className="text-sky-dark"
                                />{' '}
                                Qualidade verificada
                            </span>
                        </div>
                    </div>
                </div>

                {related.length > 0 && (
                    <section className="mt-20">
                        <h2 className="h-display mb-8 text-2xl">
                            Produtos relacionados
                        </h2>
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((item) => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </PublicLayout>
    );
}
