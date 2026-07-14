import { Head, router, usePage } from '@inertiajs/react';
import { Search, ShieldCheck, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Table, Toggle } from '@/components/admin-ui';
import Pagination from '@/components/pagination';
import AdminLayout from '@/layouts/admin-layout';
import { destroy, index, update } from '@/routes/admin/users';
import type { Paginated, User } from '@/types';

type AdminUser = User & { orders_count: number };

type UsersProps = {
    users: Paginated<AdminUser>;
    filters: { search?: string };
};

export default function Users({ users, filters }: UsersProps) {
    const { auth } = usePage().props;
    const [search, setSearch] = useState(filters.search ?? '');

    const toggleAdmin = (user: AdminUser) => {
        router.put(
            update(user.id).url,
            { is_admin: !user.is_admin },
            { preserveScroll: true },
        );
    };

    const remove = (user: AdminUser) => {
        if (confirm(`Remover "${user.name}"?`)) {
            router.delete(destroy(user.id).url, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Utilizadores">
            <Head title="Admin — Utilizadores" />

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    router.get(index().url, search ? { search } : {}, {
                        preserveState: true,
                    });
                }}
                className="relative mb-5 w-64"
            >
                <Search
                    size={15}
                    className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-mute"
                />
                <input
                    className="input pl-9"
                    placeholder="Nome ou email..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </form>

            <Table
                head={[
                    'Utilizador',
                    'Telefone',
                    'Encomendas',
                    'Admin',
                    'Registo',
                    '',
                ]}
            >
                {users.data.map((user) => {
                    const isSelf = user.id === auth.user?.id;

                    return (
                        <tr key={user.id}>
                            <td className="px-4 py-3">
                                <p className="flex items-center gap-1.5 font-semibold">
                                    {user.name}
                                    {user.is_admin && (
                                        <ShieldCheck
                                            size={14}
                                            className="text-coral"
                                        />
                                    )}
                                </p>
                                <p className="text-xs text-ink-mute">
                                    {user.email}
                                </p>
                            </td>
                            <td className="px-4 py-3 text-ink-mute">
                                {user.phone || '—'}
                            </td>
                            <td className="px-4 py-3">{user.orders_count}</td>
                            <td className="px-4 py-3">
                                {isSelf ? (
                                    <span className="text-xs text-ink-mute">
                                        (você)
                                    </span>
                                ) : (
                                    <Toggle
                                        checked={user.is_admin}
                                        onChange={() => toggleAdmin(user)}
                                        label={`Tornar ${user.name} administrador`}
                                    />
                                )}
                            </td>
                            <td className="px-4 py-3 text-xs text-ink-mute">
                                {new Date(user.created_at).toLocaleDateString(
                                    'pt',
                                )}
                            </td>
                            <td className="px-4 py-3">
                                {!isSelf && (
                                    <div className="flex justify-end">
                                        <button
                                            onClick={() => remove(user)}
                                            aria-label="Remover"
                                            className="rounded-lg p-2 text-coral hover:bg-coral/5"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                )}
                            </td>
                        </tr>
                    );
                })}
            </Table>

            <Pagination links={users.links} />
        </AdminLayout>
    );
}
