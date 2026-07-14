import { Head, Link, usePage } from '@inertiajs/react';
import {
    MailWarning,
    Package,
    ShoppingCart,
    Timer,
    Users,
    Wallet,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { StatusBadge, Table } from '@/components/admin-ui';
import AdminLayout from '@/layouts/admin-layout';
import { money } from '@/lib/cart';
import { index as ordersIndex } from '@/routes/admin/orders';
import type { Order, Product } from '@/types';

type DashboardProps = {
    stats: {
        revenue: number;
        orders: number;
        pending: number;
        products: number;
        users: number;
        messages: number;
    };
    recentOrders: Order[];
    topProducts: Product[];
    salesByMonth: { month: string; total: number }[];
};

export default function Dashboard({
    stats,
    recentOrders,
    topProducts,
    salesByMonth,
}: DashboardProps) {
    const { settings } = usePage().props;
    const currency = settings.currency;

    const cards: {
        icon: ComponentType<{ size?: number }>;
        label: string;
        value: string | number;
        color: string;
    }[] = [
        {
            icon: Wallet,
            label: 'Receita total',
            value: money(stats.revenue, currency),
            color: 'bg-coral',
        },
        {
            icon: ShoppingCart,
            label: 'Encomendas',
            value: stats.orders,
            color: 'bg-sky',
        },
        {
            icon: Timer,
            label: 'Pendentes',
            value: stats.pending,
            color: 'bg-sand text-ink',
        },
        {
            icon: Package,
            label: 'Produtos',
            value: stats.products,
            color: 'bg-ink',
        },
        {
            icon: Users,
            label: 'Utilizadores',
            value: stats.users,
            color: 'bg-sky',
        },
        {
            icon: MailWarning,
            label: 'Mensagens novas',
            value: stats.messages,
            color: 'bg-coral',
        },
    ];

    const maxSales = Math.max(...salesByMonth.map((entry) => entry.total), 1);

    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin — Dashboard" />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                    <div
                        key={card.label}
                        className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5"
                    >
                        <span
                            className={`grid h-12 w-12 place-items-center rounded-xl text-white ${card.color}`}
                        >
                            <card.icon size={21} />
                        </span>
                        <div>
                            <p className="text-xs text-ink-mute">
                                {card.label}
                            </p>
                            <p className="font-display text-xl font-black">
                                {card.value}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {salesByMonth.length > 0 && (
                <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6">
                    <h2 className="mb-5 font-display font-bold">
                        Vendas por mês
                    </h2>
                    <div className="flex h-40 items-end gap-2">
                        {salesByMonth.map((entry) => (
                            <div
                                key={entry.month}
                                className="flex flex-1 flex-col items-center gap-1.5"
                            >
                                <div
                                    className="w-full rounded-t-lg bg-gradient-to-t from-sky to-coral"
                                    style={{
                                        height: `${Math.max(6, (entry.total / maxSales) * 100)}%`,
                                    }}
                                    title={money(entry.total, currency)}
                                />
                                <span className="font-mono text-[10px] text-ink-mute">
                                    {entry.month.slice(5)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
                <div>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-display font-bold">
                            Encomendas recentes
                        </h2>
                        <Link
                            href={ordersIndex()}
                            className="text-sm font-semibold text-coral hover:underline"
                        >
                            Ver todas
                        </Link>
                    </div>

                    <Table
                        head={['Código', 'Cliente', 'Total', 'Estado', 'Data']}
                    >
                        {recentOrders.map((order) => (
                            <tr key={order.id}>
                                <td className="px-4 py-3 font-mono text-xs font-semibold">
                                    {order.code}
                                </td>
                                <td className="px-4 py-3">
                                    {order.customer_name}
                                </td>
                                <td className="px-4 py-3 font-semibold">
                                    {money(order.total, currency)}
                                </td>
                                <td className="px-4 py-3">
                                    <StatusBadge status={order.status} />
                                </td>
                                <td className="px-4 py-3 text-ink-mute">
                                    {new Date(
                                        order.created_at,
                                    ).toLocaleDateString('pt')}
                                </td>
                            </tr>
                        ))}
                    </Table>
                </div>

                <div>
                    <h2 className="mb-3 font-display font-bold">
                        Mais vendidos
                    </h2>
                    <ul className="space-y-3 rounded-2xl border border-ink/10 bg-white p-4">
                        {topProducts.map((product, index) => (
                            <li
                                key={product.id}
                                className="flex items-center gap-3"
                            >
                                <span className="font-display text-lg font-black text-ink/20">
                                    {index + 1}
                                </span>
                                <div className="h-10 w-10 overflow-hidden rounded-lg bg-paper-dim">
                                    {product.image && (
                                        <img
                                            src={product.image}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold">
                                        {product.name}
                                    </p>
                                    <p className="text-xs text-ink-mute">
                                        {product.sold_count} vendidos
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </AdminLayout>
    );
}
