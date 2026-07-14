import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { ActiveBadge, Modal, Table, Toggle } from '@/components/admin-ui';
import Field from '@/components/field';
import AdminLayout from '@/layouts/admin-layout';
import { destroy, store, update } from '@/routes/admin/categories';
import type { Category } from '@/types';

type CategoryForm = {
    name: string;
    image: string;
    is_active: boolean;
};

const emptyForm: CategoryForm = { name: '', image: '', is_active: true };

export default function Categories({ categories }: { categories: Category[] }) {
    const [editing, setEditing] = useState<Category | 'new' | null>(null);
    const form = useForm<CategoryForm>(emptyForm);

    const open = (category: Category | 'new' = 'new') => {
        form.setData(
            category === 'new'
                ? emptyForm
                : {
                      name: category.name,
                      image: category.image ?? '',
                      is_active: category.is_active,
                  },
        );
        form.clearErrors();
        setEditing(category);
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        };

        if (editing === 'new') {
            form.post(store().url, options);
        } else if (editing) {
            form.put(update(editing.id).url, options);
        }
    };

    const remove = (category: Category) => {
        if (confirm(`Remover "${category.name}"?`)) {
            router.delete(destroy(category.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Categorias">
            <Head title="Admin — Categorias" />

            <div className="mb-5 flex justify-end">
                <button onClick={() => open()} className="btn-coral">
                    <Plus size={16} /> Nova categoria
                </button>
            </div>

            <Table head={['Categoria', 'Slug', 'Produtos', 'Estado', '']}>
                {categories.map((category) => (
                    <tr key={category.id}>
                        <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 overflow-hidden rounded-lg bg-paper-dim">
                                    {category.image && (
                                        <img
                                            src={category.image}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>
                                <span className="font-semibold">
                                    {category.name}
                                </span>
                            </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-ink-mute">
                            {category.slug}
                        </td>
                        <td className="px-4 py-3">{category.products_count}</td>
                        <td className="px-4 py-3">
                            <ActiveBadge
                                active={category.is_active}
                                labels={['Activa', 'Inactiva']}
                            />
                        </td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <button
                                    onClick={() => open(category)}
                                    aria-label="Editar"
                                    className="rounded-lg p-2 hover:bg-ink/5"
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    onClick={() => remove(category)}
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

            <Modal
                open={editing !== null}
                onClose={() => setEditing(null)}
                title={
                    editing === 'new' ? 'Nova categoria' : 'Editar categoria'
                }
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

                    <Field label="Imagem (URL)" error={form.errors.image}>
                        <input
                            className="input"
                            placeholder="https://..."
                            value={form.data.image}
                            onChange={(event) =>
                                form.setData('image', event.target.value)
                            }
                        />
                    </Field>

                    <Toggle
                        checked={form.data.is_active}
                        onChange={(value) => form.setData('is_active', value)}
                        label="Activa"
                    />

                    <button
                        className="btn-coral w-full"
                        disabled={form.processing}
                    >
                        Guardar
                    </button>
                </form>
            </Modal>
        </AdminLayout>
    );
}
