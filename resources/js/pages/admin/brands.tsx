import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { ActiveBadge, Modal, Table, Toggle } from '@/components/admin-ui';
import Field from '@/components/field';
import AdminLayout from '@/layouts/admin-layout';
import { destroy, store, update } from '@/routes/admin/brands';
import type { Brand } from '@/types';

type BrandForm = {
    name: string;
    logo: string;
    is_active: boolean;
};

const emptyForm: BrandForm = { name: '', logo: '', is_active: true };

export default function Brands({ brands }: { brands: Brand[] }) {
    const [editing, setEditing] = useState<Brand | 'new' | null>(null);
    const form = useForm<BrandForm>(emptyForm);

    const open = (brand: Brand | 'new' = 'new') => {
        form.setData(
            brand === 'new'
                ? emptyForm
                : {
                      name: brand.name,
                      logo: brand.logo ?? '',
                      is_active: brand.is_active,
                  },
        );
        form.clearErrors();
        setEditing(brand);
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

    const remove = (brand: Brand) => {
        if (confirm(`Remover "${brand.name}"?`)) {
            router.delete(destroy(brand.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Marcas">
            <Head title="Admin — Marcas" />

            <div className="mb-5 flex justify-end">
                <button onClick={() => open()} className="btn-coral">
                    <Plus size={16} /> Nova marca
                </button>
            </div>

            <Table head={['Marca', 'Slug', 'Produtos', 'Estado', '']}>
                {brands.map((brand) => (
                    <tr key={brand.id}>
                        <td className="px-4 py-3 font-semibold">
                            {brand.name}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-ink-mute">
                            {brand.slug}
                        </td>
                        <td className="px-4 py-3">{brand.products_count}</td>
                        <td className="px-4 py-3">
                            <ActiveBadge
                                active={brand.is_active}
                                labels={['Activa', 'Inactiva']}
                            />
                        </td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <button
                                    onClick={() => open(brand)}
                                    aria-label="Editar"
                                    className="rounded-lg p-2 hover:bg-ink/5"
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    onClick={() => remove(brand)}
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
                title={editing === 'new' ? 'Nova marca' : 'Editar marca'}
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

                    <Field label="Logo (URL)" error={form.errors.logo}>
                        <input
                            className="input"
                            placeholder="https://..."
                            value={form.data.logo}
                            onChange={(event) =>
                                form.setData('logo', event.target.value)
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
