import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { ActiveBadge, Modal, Table, Toggle } from '@/components/admin-ui';
import Field from '@/components/field';
import AdminLayout from '@/layouts/admin-layout';
import { destroy, store, update } from '@/routes/admin/sliders';
import type { Slider } from '@/types';

type SliderForm = {
    title: string;
    subtitle: string;
    image: string;
    cta_text: string;
    cta_link: string;
    sort: string;
    is_active: boolean;
};

const emptyForm: SliderForm = {
    title: '',
    subtitle: '',
    image: '',
    cta_text: '',
    cta_link: '',
    sort: '0',
    is_active: true,
};

export default function Sliders({ sliders }: { sliders: Slider[] }) {
    const [editing, setEditing] = useState<Slider | 'new' | null>(null);
    const form = useForm<SliderForm>(emptyForm);

    const open = (slider: Slider | 'new' = 'new') => {
        form.setData(
            slider === 'new'
                ? emptyForm
                : {
                      title: slider.title,
                      subtitle: slider.subtitle ?? '',
                      image: slider.image ?? '',
                      cta_text: slider.cta_text ?? '',
                      cta_link: slider.cta_link ?? '',
                      sort: String(slider.sort),
                      is_active: slider.is_active,
                  },
        );
        form.clearErrors();
        setEditing(slider);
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

    const remove = (slider: Slider) => {
        if (confirm(`Remover slide "${slider.title}"?`)) {
            router.delete(destroy(slider.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Slider">
            <Head title="Admin — Slider" />

            <div className="mb-5 flex justify-end">
                <button onClick={() => open()} className="btn-coral">
                    <Plus size={16} /> Novo slide
                </button>
            </div>

            <Table head={['Ordem', 'Título', 'CTA', 'Estado', '']}>
                {sliders.map((slider) => (
                    <tr key={slider.id}>
                        <td className="px-4 py-3 font-mono font-bold">
                            {slider.sort}
                        </td>
                        <td className="px-4 py-3">
                            <p className="font-semibold">{slider.title}</p>
                            <p className="truncate text-xs text-ink-mute">
                                {slider.subtitle}
                            </p>
                        </td>
                        <td className="px-4 py-3 text-xs">
                            {slider.cta_text}{' '}
                            <span className="text-ink-mute">
                                → {slider.cta_link}
                            </span>
                        </td>
                        <td className="px-4 py-3">
                            <ActiveBadge
                                active={slider.is_active}
                                labels={['Activo', 'Inactivo']}
                            />
                        </td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <button
                                    onClick={() => open(slider)}
                                    aria-label="Editar"
                                    className="rounded-lg p-2 hover:bg-ink/5"
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    onClick={() => remove(slider)}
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
                title={editing === 'new' ? 'Novo slide' : 'Editar slide'}
                wide
            >
                <form onSubmit={submit} className="space-y-4">
                    <Field label="Título" error={form.errors.title}>
                        <input
                            className="input"
                            value={form.data.title}
                            onChange={(event) =>
                                form.setData('title', event.target.value)
                            }
                            required
                        />
                    </Field>

                    <Field label="Subtítulo" error={form.errors.subtitle}>
                        <input
                            className="input"
                            value={form.data.subtitle}
                            onChange={(event) =>
                                form.setData('subtitle', event.target.value)
                            }
                        />
                    </Field>

                    <Field
                        label="Imagem (URL, opcional)"
                        error={form.errors.image}
                    >
                        <input
                            className="input"
                            placeholder="https://..."
                            value={form.data.image}
                            onChange={(event) =>
                                form.setData('image', event.target.value)
                            }
                        />
                    </Field>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field
                            label="Texto do botão"
                            error={form.errors.cta_text}
                        >
                            <input
                                className="input"
                                value={form.data.cta_text}
                                onChange={(event) =>
                                    form.setData('cta_text', event.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Link do botão"
                            error={form.errors.cta_link}
                        >
                            <input
                                className="input"
                                placeholder="/shop"
                                value={form.data.cta_link}
                                onChange={(event) =>
                                    form.setData('cta_link', event.target.value)
                                }
                            />
                        </Field>
                        <Field label="Ordem" error={form.errors.sort}>
                            <input
                                type="number"
                                min="0"
                                className="input"
                                value={form.data.sort}
                                onChange={(event) =>
                                    form.setData('sort', event.target.value)
                                }
                            />
                        </Field>
                    </div>

                    <Toggle
                        checked={form.data.is_active}
                        onChange={(value) => form.setData('is_active', value)}
                        label="Activo"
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
