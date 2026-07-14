import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { ActiveBadge, Modal, Table, Toggle } from '@/components/admin-ui';
import Field from '@/components/field';
import AdminLayout from '@/layouts/admin-layout';
import { destroy, store, update } from '@/routes/admin/coupons';
import type { Coupon } from '@/types';

type CouponForm = {
    code: string;
    type: 'percent' | 'fixed';
    value: string;
    min_total: string;
    max_uses: string;
    expires_at: string;
    is_active: boolean;
};

const emptyForm: CouponForm = {
    code: '',
    type: 'percent',
    value: '',
    min_total: '',
    max_uses: '',
    expires_at: '',
    is_active: true,
};

export default function Coupons({ coupons }: { coupons: Coupon[] }) {
    const [editing, setEditing] = useState<Coupon | 'new' | null>(null);
    const form = useForm<CouponForm>(emptyForm);

    const open = (coupon: Coupon | 'new' = 'new') => {
        form.setData(
            coupon === 'new'
                ? emptyForm
                : {
                      code: coupon.code,
                      type: coupon.type,
                      value: String(coupon.value),
                      min_total: coupon.min_total
                          ? String(coupon.min_total)
                          : '',
                      max_uses:
                          coupon.max_uses === null
                              ? ''
                              : String(coupon.max_uses),
                      expires_at: coupon.expires_at
                          ? coupon.expires_at.slice(0, 10)
                          : '',
                      is_active: coupon.is_active,
                  },
        );
        form.clearErrors();
        setEditing(coupon);
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        };

        form.transform((data) => ({
            ...data,
            min_total: data.min_total || 0,
            max_uses: data.max_uses || null,
            expires_at: data.expires_at || null,
        }));

        if (editing === 'new') {
            form.post(store().url, options);
        } else if (editing) {
            form.put(update(editing.id).url, options);
        }
    };

    const remove = (coupon: Coupon) => {
        if (confirm(`Remover cupão ${coupon.code}?`)) {
            router.delete(destroy(coupon.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Cupões">
            <Head title="Admin — Cupões" />

            <div className="mb-5 flex justify-end">
                <button onClick={() => open()} className="btn-coral">
                    <Plus size={16} /> Novo cupão
                </button>
            </div>

            <Table
                head={[
                    'Código',
                    'Desconto',
                    'Mínimo',
                    'Usos',
                    'Expira',
                    'Estado',
                    '',
                ]}
            >
                {coupons.map((coupon) => (
                    <tr key={coupon.id}>
                        <td className="px-4 py-3 font-mono font-bold text-coral">
                            {coupon.code}
                        </td>
                        <td className="px-4 py-3 font-semibold">
                            {coupon.type === 'percent'
                                ? `${coupon.value}%`
                                : `${coupon.value} MT`}
                        </td>
                        <td className="px-4 py-3">{coupon.min_total} MT</td>
                        <td className="px-4 py-3">
                            {coupon.used}
                            {coupon.max_uses ? ` / ${coupon.max_uses}` : ''}
                        </td>
                        <td className="px-4 py-3 text-xs text-ink-mute">
                            {coupon.expires_at
                                ? new Date(
                                      coupon.expires_at,
                                  ).toLocaleDateString('pt')
                                : '—'}
                        </td>
                        <td className="px-4 py-3">
                            <ActiveBadge
                                active={coupon.is_active}
                                labels={['Activo', 'Inactivo']}
                            />
                        </td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <button
                                    onClick={() => open(coupon)}
                                    aria-label="Editar"
                                    className="rounded-lg p-2 hover:bg-ink/5"
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    onClick={() => remove(coupon)}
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
                title={editing === 'new' ? 'Novo cupão' : 'Editar cupão'}
            >
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Código" error={form.errors.code}>
                            <input
                                className="input uppercase"
                                value={form.data.code}
                                onChange={(event) =>
                                    form.setData(
                                        'code',
                                        event.target.value.toUpperCase(),
                                    )
                                }
                                required
                            />
                        </Field>
                        <Field label="Tipo" error={form.errors.type}>
                            <select
                                className="input"
                                value={form.data.type}
                                onChange={(event) =>
                                    form.setData(
                                        'type',
                                        event.target
                                            .value as CouponForm['type'],
                                    )
                                }
                            >
                                <option value="percent">Percentagem (%)</option>
                                <option value="fixed">Valor fixo (MT)</option>
                            </select>
                        </Field>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label={
                                form.data.type === 'percent'
                                    ? 'Valor (%)'
                                    : 'Valor (MT)'
                            }
                            error={form.errors.value}
                        >
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                className="input"
                                value={form.data.value}
                                onChange={(event) =>
                                    form.setData('value', event.target.value)
                                }
                                required
                            />
                        </Field>
                        <Field
                            label="Compra mínima (MT)"
                            error={form.errors.min_total}
                        >
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                className="input"
                                value={form.data.min_total}
                                onChange={(event) =>
                                    form.setData(
                                        'min_total',
                                        event.target.value,
                                    )
                                }
                            />
                        </Field>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="Usos máximos"
                            error={form.errors.max_uses}
                        >
                            <input
                                type="number"
                                min="1"
                                className="input"
                                placeholder="Ilimitado"
                                value={form.data.max_uses}
                                onChange={(event) =>
                                    form.setData('max_uses', event.target.value)
                                }
                            />
                        </Field>
                        <Field label="Expira em" error={form.errors.expires_at}>
                            <input
                                type="date"
                                className="input"
                                value={form.data.expires_at}
                                onChange={(event) =>
                                    form.setData(
                                        'expires_at',
                                        event.target.value,
                                    )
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
