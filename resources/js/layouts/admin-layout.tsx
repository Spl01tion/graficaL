import { Link, usePage } from '@inertiajs/react';
import {
    Award,
    Home,
    Image,
    LayoutDashboard,
    LogOut,
    Menu,
    Package,
    Settings,
    ShoppingCart,
    Tag,
    Ticket,
    Users,
    X,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import CmykBar from '@/components/cmyk-bar';
import Flash from '@/components/flash';
import { home, logout } from '@/routes';
import { dashboard, settings } from '@/routes/admin';
import { index as brands } from '@/routes/admin/brands';
import { index as categories } from '@/routes/admin/categories';
import { index as coupons } from '@/routes/admin/coupons';
import { index as orders } from '@/routes/admin/orders';
import { index as products } from '@/routes/admin/products';
import { index as sliders } from '@/routes/admin/sliders';
import { index as users } from '@/routes/admin/users';

const nav = [
    {
        href: dashboard().url,
        label: 'Dashboard',
        icon: LayoutDashboard,
        exact: true,
    },
    { href: products().url, label: 'Produtos', icon: Package },
    { href: categories().url, label: 'Categorias', icon: Tag },
    { href: brands().url, label: 'Marcas', icon: Award },
    { href: orders().url, label: 'Encomendas', icon: ShoppingCart },
    { href: sliders().url, label: 'Slider', icon: Image },
    { href: coupons().url, label: 'Cupões', icon: Ticket },
    { href: users().url, label: 'Utilizadores', icon: Users },
    { href: settings().url, label: 'Definições', icon: Settings },
];

export default function AdminLayout({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    const { props, url } = usePage();
    const { auth } = props;
    const [open, setOpen] = useState(false);

    const isActive = (item: (typeof nav)[number]) =>
        item.exact ? url === item.href : url.startsWith(item.href);

    return (
        <div className="flex min-h-screen bg-paper">
            {open && (
                <div
                    className="fixed inset-0 z-30 bg-ink/50 lg:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside
                className={`fixed z-40 flex h-full w-64 flex-col bg-ink text-paper transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="p-5">
                    <p className="font-display text-xl font-black">
                        Gráfica<span className="text-coral">Lifei</span>
                    </p>
                    <p className="font-mono text-[11px] tracking-widest text-paper/40 uppercase">
                        Painel admin
                    </p>
                </div>

                <CmykBar />

                <nav className="flex-1 overflow-y-auto p-3">
                    {nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`mb-1 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                                isActive(item)
                                    ? 'bg-coral text-white'
                                    : 'text-paper/70 hover:bg-paper/10 hover:text-paper'
                            }`}
                        >
                            <item.icon size={17} /> {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="border-t border-paper/10 p-3">
                    <Link
                        href={home()}
                        className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-paper/70 hover:bg-paper/10"
                    >
                        <Home size={17} /> Ver o site
                    </Link>
                    <Link
                        href={logout()}
                        as="button"
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-paper/70 hover:bg-paper/10"
                    >
                        <LogOut size={17} /> Sair
                    </Link>
                </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-ink/10 bg-white px-5">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setOpen(!open)}
                            className="rounded-lg p-2 hover:bg-ink/5 lg:hidden"
                            aria-label="Menu"
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                        <h1 className="font-display text-lg font-bold">
                            {title}
                        </h1>
                    </div>
                    <p className="hidden text-sm text-ink-mute sm:block">
                        {auth.user?.name}
                    </p>
                </header>

                <main className="flex-1 p-5 lg:p-8">{children}</main>
            </div>

            <Flash />
        </div>
    );
}
