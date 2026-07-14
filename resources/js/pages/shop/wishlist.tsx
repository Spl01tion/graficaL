import { Head, Link } from '@inertiajs/react';
import { Heart } from 'lucide-react';
import ProductCard from '@/components/product-card';
import PublicLayout from '@/layouts/public-layout';
import { shop } from '@/routes';
import type { WishlistItem } from '@/types';

export default function Wishlist({ items }: { items: WishlistItem[] }) {
    return (
        <PublicLayout>
            <Head title="Lista de desejos" />

            <div className="container-x py-12">
                <h1 className="h-display mb-8 text-3xl sm:text-4xl">
                    A minha lista de desejos
                </h1>

                {items.length ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {items.map(
                            (item) =>
                                item.product && (
                                    <ProductCard
                                        key={item.id}
                                        product={item.product}
                                    />
                                ),
                        )}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-ink/20 p-16 text-center">
                        <Heart
                            size={40}
                            className="mx-auto mb-3 text-ink-mute"
                        />
                        <p className="mb-1 font-display text-lg font-bold">
                            Ainda não guardou nenhum produto
                        </p>
                        <p className="mb-5 text-sm text-ink-mute">
                            Toque no coração de um produto para o guardar aqui.
                        </p>
                        <Link href={shop()} className="btn-coral">
                            Explorar a loja
                        </Link>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
