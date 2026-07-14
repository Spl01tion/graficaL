import { Head, router, usePage } from '@inertiajs/react';
import { Eye, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
    Modal,
    StatusBadge,
    Table,
    statusOptions,
} from '@/components/admin-ui';
import Pagination from '@/components/pagination';
import AdminLayout from '@/layouts/admin-layout';
import { money } from '@/lib/cart';
import { destroy, index, update } from '@/routes/admin/orders';
import type { Order, OrderStatus, Paginated } from '@/types';

type OrdersProps = {
    orders: Paginated<Order>;
    filters: { status?: string; search?: string };
};

export default function Orders({ orders, filters }: OrdersProps) {
    const { settings } = usePage().props;
    const [viewing, setViewing] = useState<Order | null>(null);
    const [search, setSearch] = useState(filters.search ?? '');

    const filter = (params: { status?: string }) => {
        router.get(
            index().url,
            { ...filters, ...params, search: search || undefined },
            { preserveState: true },
        );
    };

    const setStatus = (order: Order, status: OrderStatus) => {
        router.put(update(order.id).url, { status }, { preserveScroll: true });
    };

    const remove = (order: Order) => {
        if (confirm(`Remover encomenda ${order.code}?`)) {
            router.delete(destroy(order.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Encomendas">
            <Head title="Admin — Encomendas" />

            <div className="mb-5 flex flex-wrap items-center gap-3">
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        filter({});
                    }}
                    className="relative"
                >
                    <Search
                        size={15}
                        className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-mute"
                    />
                    <input
                        className="input w-64 pl-9"
                        placeholder="Código ou cliente..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </form>

                <select
                    className="input w-auto"
                    value={filters.status ?? ''}
                    onChange={(event) =>
                        filter({ status: event.target.value || undefined })
                    }
                    aria-label="Filtrar por estado"
                >
                    <option value="">Todos os estados</option>
                    {statusOptions.map((status) => (
                        <option key={status} value={status}>
                            {status.replace('_', ' ')}
                        </option>
                    ))}
                </select>
            </div>

            <Table
                head={[
                    'Código',
                    'Cliente',
                    'Items',
                    'Total',
                    'Pagamento',
                    'Estado',
                    'Data',
                    '',
                ]}
            >
                {orders.data.map((order) => (
                    <tr key={order.id}>
                        <td className="px-4 py-3 font-mono text-xs font-semibold">
                            {order.code}
                        </td>
                        <td className="px-4 py-3">
                            <p className="font-semibold">
                                {order.customer_name}
                            </p>
                            <p className="text-xs text-ink-mute">
                                {order.customer_phone}
                            </p>
                        </td>
                        <td className="px-4 py-3">{order.items.length}</td>
                        <td className="px-4 py-3 font-semibold">
                            {money(order.total, settings.currency)}
                        </td>
                        <td className="px-4 py-3 text-xs text-ink-mute uppercase">
                            {order.payment_method}
                        </td>
                        <td className="px-4 py-3">
                            <select
                                value={order.status}
                                onChange={(event) =>
                                    setStatus(
                                        order,
                                        event.target.value as OrderStatus,
                                    )
                                }
                                className="input w-auto! py-1.5! text-xs"
                                aria-label={`Estado da encomenda ${order.code}`}
                            >
                                {statusOptions.map((status) => (
                                    <option key={status} value={status}>
                                        {status.replace('_', ' ')}
                                    </option>
                                ))}
                            </select>
                        </td>
                        <td className="px-4 py-3 text-xs text-ink-mute">
                            {new Date(order.created_at).toLocaleDateString(
                                'pt',
                            )}
                        </td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <button
                                    onClick={() => setViewing(order)}
                                    aria-label="Ver detalhes"
                                    className="rounded-lg p-2 hover:bg-ink/5"
                                >
                                    <Eye size={15} />
                                </button>
                                <button
                                    onClick={() => remove(order)}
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

            <Pagination links={orders.links} />

            <Modal
                open={viewing !== null}
                onClose={() => setViewing(null)}
                title={`Encomenda ${viewing?.code ?? ''}`}
                wide
            >
                {viewing && (
                    <div className="space-y-5 text-sm">
                        <div className="flex items-center justify-between">
                            <StatusBadge status={viewing.status} />
                            <span className="text-ink-mute">
                                {new Date(viewing.created_at).toLocaleString(
                                    'pt',
                                )}
                            </span>
                        </div>

                        <div className="grid gap-4 rounded-xl bg-paper p-4 sm:grid-cols-2">
                            <div>
                                <p className="font-mono text-[11px] text-ink-mute uppercase">
                                    Cliente
                                </p>
                                <p className="font-semibold">
                                    {viewing.customer_name}
                                </p>
                                <p>{viewing.customer_email}</p>
                                <p>{viewing.customer_phone}</p>
                            </div>
                            <div>
                                <p className="font-mono text-[11px] text-ink-mute uppercase">
                                    Entrega / Pagamento
                                </p>
                                <p>
                                    {viewing.address || 'Levantamento na loja'}
                                </p>
                                <p className="uppercase">
                                    {viewing.payment_method}
                                </p>
                            </div>
                        </div>

                        {viewing.notes && (
                            <p className="rounded-xl bg-sand/10 p-3">
                                <b>Notas:</b> {viewing.notes}
                            </p>
                        )}

                        <ul className="divide-y divide-ink/5">
                            {viewing.items.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex justify-between py-2"
                                >
                                    <span>
                                        {item.product_name} ×{item.qty}
                                    </span>
                                    <span className="font-semibold">
                                        {money(
                                            item.price * item.qty,
                                            settings.currency,
                                        )}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <dl className="space-y-1 border-t border-ink/10 pt-3">
                            <div className="flex justify-between">
                                <dt className="text-ink-mute">Subtotal</dt>
                                <dd>
                                    {money(viewing.subtotal, settings.currency)}
                                </dd>
                            </div>
                            {viewing.discount > 0 && (
                                <div className="flex justify-between text-sky-dark">
                                    <dt>Desconto</dt>
                                    <dd>
                                        -
                                        {money(
                                            viewing.discount,
                                            settings.currency,
                                        )}
                                    </dd>
                                </div>
                            )}
                            <div className="flex justify-between font-display text-lg font-black">
                                <dt>Total</dt>
                                <dd>
                                    {money(viewing.total, settings.currency)}
                                </dd>
                            </div>
                        </dl>
                    </div>
                )}
            </Modal>
        </AdminLayout>
    );
}
