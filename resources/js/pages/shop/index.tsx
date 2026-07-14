import { Head, router } from '@inertiajs/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import CmykBar from '@/components/cmyk-bar';
import Pagination from '@/components/pagination';
import ProductCard from '@/components/product-card';
import PublicLayout from '@/layouts/public-layout';
import { shop } from '@/routes';
import type { Brand, Category, Paginated, Product } from '@/types';

type Filters = {
    search?: string;
    category?: string;
    brand?: string;
    min_price?: string;
    max_price?: string;
    sort?: string;
};

type ShopIndexProps = {
    products: Paginated<Product>;
    categories: Category[];
    brands: Brand[];
    filters: Filters;
};

const emptyFilters: Required<Filters> = {
    search: '',
    category: '',
    brand: '',
    min_price: '',
    max_price: '',
    sort: '',
};

export default function ShopIndex({
    products,
    categories,
    brands,
    filters,
}: ShopIndexProps) {
    const [values, setValues] = useState<Required<Filters>>({
        ...emptyFilters,
        ...filters,
    });
    const [showFilters, setShowFilters] = useState(false);

    const apply = (next: Required<Filters> = values) => {
        const query = Object.fromEntries(
            Object.entries(next).filter(([, value]) => value !== ''),
        );
        router.get(shop().url, query, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    /** Text and price inputs wait for an explicit submit; the rest apply straight away. */
    const set = (key: keyof Filters, value: string) => {
        const next = { ...values, [key]: value };
        setValues(next);

        if (key !== 'search' && key !== 'min_price' && key !== 'max_price') {
            apply(next);
        }
    };

    const clear = () => {
        setValues(emptyFilters);
        router.get(shop().url);
    };

    const hasFilters = Object.values(values).some(Boolean);

    return (
        <PublicLayout>
            <Head title="Shop" />

            <section className="relative overflow-hidden bg-ink py-12 text-paper">
                <div
                    className="halftone absolute inset-0 text-paper/[0.06]"
                    aria-hidden="true"
                />
                <div className="container-x relative">
                    <p className="eyebrow mb-2 text-sand">A loja</p>
                    <h1 className="h-display text-4xl">Shop</h1>
                </div>
                <CmykBar className="absolute bottom-0" />
            </section>

            <div className="container-x grid gap-8 py-12 lg:grid-cols-[260px_1fr]">
                <aside
                    className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}
                >
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            apply();
                        }}
                        className="relative"
                    >
                        <Search
                            size={16}
                            className="absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-mute"
                        />
                        <input
                            className="input pl-10"
                            placeholder="Pesquisar produtos..."
                            value={values.search}
                            onChange={(event) =>
                                setValues({
                                    ...values,
                                    search: event.target.value,
                                })
                            }
                            aria-label="Pesquisar produtos"
                        />
                    </form>

                    <FilterGroup title="Categorias">
                        {categories.map((category) => (
                            <FilterOption
                                key={category.id}
                                active={values.category === category.slug}
                                onClick={() =>
                                    set(
                                        'category',
                                        values.category === category.slug
                                            ? ''
                                            : category.slug,
                                    )
                                }
                            >
                                {category.name}{' '}
                                <span className="text-ink-mute">
                                    ({category.products_count})
                                </span>
                            </FilterOption>
                        ))}
                    </FilterGroup>

                    <FilterGroup title="Marcas">
                        {brands.map((brand) => (
                            <FilterOption
                                key={brand.id}
                                active={values.brand === brand.slug}
                                onClick={() =>
                                    set(
                                        'brand',
                                        values.brand === brand.slug
                                            ? ''
                                            : brand.slug,
                                    )
                                }
                            >
                                {brand.name}
                            </FilterOption>
                        ))}
                    </FilterGroup>

                    <FilterGroup title="Preço (MT)">
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                min="0"
                                className="input"
                                placeholder="Mín"
                                value={values.min_price}
                                onChange={(event) =>
                                    setValues({
                                        ...values,
                                        min_price: event.target.value,
                                    })
                                }
                                aria-label="Preço mínimo"
                            />
                            <span className="text-ink-mute">—</span>
                            <input
                                type="number"
                                min="0"
                                className="input"
                                placeholder="Máx"
                                value={values.max_price}
                                onChange={(event) =>
                                    setValues({
                                        ...values,
                                        max_price: event.target.value,
                                    })
                                }
                                aria-label="Preço máximo"
                            />
                        </div>
                        <button
                            onClick={() => apply()}
                            className="btn-ink mt-3 w-full py-2! text-xs"
                        >
                            Aplicar preço
                        </button>
                    </FilterGroup>

                    {hasFilters && (
                        <button
                            onClick={clear}
                            className="flex items-center gap-1.5 text-sm font-semibold text-coral hover:underline"
                        >
                            <X size={14} /> Limpar filtros
                        </button>
                    )}
                </aside>

                <div>
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-ink-mute">
                            {products.total}{' '}
                            {products.total === 1
                                ? 'produto encontrado'
                                : 'produtos encontrados'}
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="btn-outline px-4! py-2! text-xs lg:hidden"
                            >
                                <SlidersHorizontal size={14} /> Filtros
                            </button>
                            <select
                                className="input w-auto"
                                value={values.sort}
                                onChange={(event) =>
                                    set('sort', event.target.value)
                                }
                                aria-label="Ordenar por"
                            >
                                <option value="">Mais recentes</option>
                                <option value="popular">Mais vendidos</option>
                                <option value="price_asc">
                                    Preço: menor → maior
                                </option>
                                <option value="price_desc">
                                    Preço: maior → menor
                                </option>
                            </select>
                        </div>
                    </div>

                    {products.data.length ? (
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {products.data.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-ink/20 p-16 text-center">
                            <p className="mb-1 font-display text-lg font-bold">
                                Nenhum produto encontrado
                            </p>
                            <p className="mb-4 text-sm text-ink-mute">
                                Experimente remover alguns filtros ou pesquisar
                                outro termo.
                            </p>
                            <button onClick={clear} className="btn-ink">
                                Limpar filtros
                            </button>
                        </div>
                    )}

                    <Pagination links={products.links} />
                </div>
            </div>
        </PublicLayout>
    );
}

function FilterGroup({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-ink/10 bg-white p-5">
            <h3 className="mb-3 font-display text-sm font-bold tracking-wide uppercase">
                {title}
            </h3>
            <div className="space-y-1">{children}</div>
        </div>
    );
}

function FilterOption({
    active,
    onClick,
    children,
}: {
    active: boolean;
    onClick: () => void;
    children: ReactNode;
}) {
    return (
        <button
            onClick={onClick}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                active ? 'bg-ink font-semibold text-paper' : 'hover:bg-ink/5'
            }`}
        >
            {children}
        </button>
    );
}
