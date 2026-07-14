import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { ActiveBadge, Modal, Table, Toggle } from '@/components/admin-ui';
import Field from '@/components/field';
import Pagination from '@/components/pagination';
import AdminLayout from '@/layouts/admin-layout';
import { money } from '@/lib/cart';
import { destroy, index, store, update } from '@/routes/admin/products';
import type { Brand, Category, Paginated, Product } from '@/types';

type ProductForm = {
    name: string;
    description: string;
    price: string;
    sale_price: string;
    stock: string;
    sku: string;
    images: string[];
    category_id: string;
    brand_id: string;
    is_featured: boolean;
    is_active: boolean;
};

const emptyForm: ProductForm = {
    name: '',
    description: '',
    price: '',
    sale_price: '',
    stock: '0',
    sku: '',
    images: [''],
    category_id: '',
    brand_id: '',
    is_featured: false,
    is_active: true,
};

type ProductsProps = {
    products: Paginated<Product>;
    categories: Pick<Category, 'id' | 'name'>[];
    brands: Pick<Brand, 'id' | 'name'>[];
    filters: { search?: string };
};

export default function Products({
    products,
    categories,
    brands,
    filters,
}: ProductsProps) {
    const { settings } = usePage().props;
    const [editing, setEditing] = useState<Product | 'new' | null>(null);
    const [search, setSearch] = useState(filters.search ?? '');
    const form = useForm<ProductForm>(emptyForm);

    const openNew = () => {
        form.setData(emptyForm);
        form.clearErrors();
        setEditing('new');
    };

    const openEdit = (product: Product) => {
        form.setData({
            name: product.name,
            description: product.description ?? '',
            price: String(product.price),
            sale_price:
                product.sale_price === null ? '' : String(product.sale_price),
            stock: String(product.stock),
            sku: product.sku ?? '',
            images: product.images?.length ? product.images : [''],
            category_id:
                product.category_id === null ? '' : String(product.category_id),
            brand_id: product.brand_id === null ? '' : String(product.brand_id),
            is_featured: product.is_featured,
            is_active: product.is_active,
        });
        form.clearErrors();
        setEditing(product);
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        };

        form.transform((data) => ({
            ...data,
            sale_price: data.sale_price || null,
            category_id: data.category_id || null,
            brand_id: data.brand_id || null,
            images: data.images.filter(Boolean),
        }));

        if (editing === 'new') {
            form.post(store().url, options);
        } else if (editing) {
            form.put(update(editing.id).url, options);
        }
    };

    const remove = (product: Product) => {
        if (confirm(`Remover "${product.name}"?`)) {
            router.delete(destroy(product.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Produtos">
            <Head title="Admin — Produtos" />

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        router.get(index().url, search ? { search } : {}, {
                            preserveState: true,
                        });
                    }}
                    className="relative"
                >
                    <Search
                        size={15}
                        className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-mute"
                    />
                    <input
                        className="input w-64 pl-9"
                        placeholder="Pesquisar..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </form>

                <button onClick={openNew} className="btn-coral">
                    <Plus size={16} /> Novo produto
                </button>
            </div>

            <Table
                head={['Produto', 'Categoria', 'Preço', 'Stock', 'Estado', '']}
            >
                {products.data.map((product) => (
                    <tr key={product.id}>
                        <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-paper-dim">
                                    {product.image && (
                                        <img
                                            src={product.image}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate font-semibold">
                                        {product.name}
                                    </p>
                                    <p className="font-mono text-xs text-ink-mute">
                                        {product.sku}
                                    </p>
                                </div>
                            </div>
                        </td>
                        <td className="px-4 py-3 text-ink-mute">
                            {product.category?.name ?? '—'}
                        </td>
                        <td className="px-4 py-3 font-semibold">
                            {money(product.final_price, settings.currency)}
                        </td>
                        <td className="px-4 py-3">{product.stock}</td>
                        <td className="px-4 py-3">
                            <ActiveBadge
                                active={product.is_active}
                                labels={['Activo', 'Inactivo']}
                            />
                        </td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <button
                                    onClick={() => openEdit(product)}
                                    aria-label="Editar"
                                    className="rounded-lg p-2 hover:bg-ink/5"
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    onClick={() => remove(product)}
                                    aria-label="Remover"
                                    className="rounded-lg p-2 text-coral hover:bg-coral/5"
                                >
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </Table>

            <Pagination links={products.links} />

            <Modal
                open={editing !== null}
                onClose={() => setEditing(null)}
                title={editing === 'new' ? 'Novo produto' : 'Editar produto'}
                wide
            >
                <form onSubmit={submit} className="space-y-4">
                    <Field label="Nome" error={form.errors.name}>
                        <input
                            className="input"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            required
                        />
                    </Field>

                    <Field label="Descrição" error={form.errors.description}>
                        <textarea
                            rows={3}
                            className="input"
                            value={form.data.description}
                            onChange={(event) =>
                                form.setData('description', event.target.value)
                            }
                        />
                    </Field>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Preço" error={form.errors.price}>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                className="input"
                                value={form.data.price}
                                onChange={(event) =>
                                    form.setData('price', event.target.value)
                                }
                                required
                            />
                        </Field>
                        <Field
                            label="Preço promo"
                            error={form.errors.sale_price}
                        >
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                className="input"
                                value={form.data.sale_price}
                                onChange={(event) =>
                                    form.setData(
                                        'sale_price',
                                        event.target.value,
                                    )
                                }
                            />
                        </Field>
                        <Field label="Stock" error={form.errors.stock}>
                            <input
                                type="number"
                                min="0"
                                className="input"
                                value={form.data.stock}
                                onChange={(event) =>
                                    form.setData('stock', event.target.value)
                                }
                                required
                            />
                        </Field>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="SKU" error={form.errors.sku}>
                            <input
                                className="input"
                                value={form.data.sku}
                                onChange={(event) =>
                                    form.setData('sku', event.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Categoria"
                            error={form.errors.category_id}
                        >
                            <select
                                className="input"
                                value={form.data.category_id}
                                onChange={(event) =>
                                    form.setData(
                                        'category_id',
                                        event.target.value,
                                    )
                                }
                            >
                                <option value="">— Sem categoria —</option>
                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Marca" error={form.errors.brand_id}>
                            <select
                                className="input"
                                value={form.data.brand_id}
                                onChange={(event) =>
                                    form.setData('brand_id', event.target.value)
                                }
                            >
                                <option value="">— Sem marca —</option>
                                {brands.map((brand) => (
                                    <option key={brand.id} value={brand.id}>
                                        {brand.name}
                                    </option>
                                ))}
                            </select>
                        </Field>
                    </div>

                    <Field label="Imagens (URLs)" error={form.errors.images}>
                        {form.data.images.map((image, index) => (
                            <input
                                key={index}
                                className="input mb-2"
                                placeholder="https://..."
                                value={image}
                                onChange={(event) =>
                                    form.setData(
                                        'images',
                                        form.data.images.map(
                                            (value, position) =>
                                                position === index
                                                    ? event.target.value
                                                    : value,
                                        ),
                                    )
                                }
                            />
                        ))}
                        <button
                            type="button"
                            onClick={() =>
                                form.setData('images', [
                                    ...form.data.images,
                                    '',
                                ])
                            }
                            className="text-sm font-semibold text-coral hover:underline"
                        >
                            + Adicionar imagem
                        </button>
                    </Field>

                    <div className="flex gap-6">
                        <Toggle
                            checked={form.data.is_active}
                            onChange={(value) =>
                                form.setData('is_active', value)
                            }
                            label="Activo"
                        />
                        <Toggle
                            checked={form.data.is_featured}
                            onChange={(value) =>
                                form.setData('is_featured', value)
                            }
                            label="Em destaque"
                        />
                    </div>

                    <button
                        className="btn-coral w-full"
                        disabled={form.processing}
                    >
                        {form.processing ? 'A guardar...' : 'Guardar produto'}
                    </button>
                </form>
            </Modal>
        </AdminLayout>
    );
}
