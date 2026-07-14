import { Link, usePage } from '@inertiajs/react';
import { Heart, Menu, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import Logo from '@/components/logo';
import { useCart } from '@/lib/cart';
import {
    about,
    contact,
    home,
    login,
    logout,
    services,
    shop,
    wishlist,
} from '@/routes';
import { dashboard } from '@/routes/admin';

const links = [
    { href: home().url, label: 'Início' },
    { href: shop().url, label: 'Shop' },
    { href: services().url, label: 'Serviços' },
    { href: about().url, label: 'Sobre' },
    { href: contact().url, label: 'Contacto' },
];

export default function Navbar() {
    const { props, url } = usePage();
    const { auth, wishlistCount } = props;
    const cart = useCart();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string) =>
        href === '/' ? url === '/' : url.startsWith(href);

    return (
        <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
            <nav className="container-x flex h-16 items-center justify-between gap-4">
                <Logo />

                <ul className="hidden items-center gap-1 lg:flex">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                    isActive(link.href)
                                        ? 'bg-ink text-paper'
                                        : 'text-ink-soft hover:bg-ink/5'
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-1">
                    <Link
                        href={auth.user ? wishlist() : login()}
                        aria-label="Lista de desejos"
                        className="relative rounded-full p-2.5 hover:bg-ink/5"
                    >
                        <Heart size={20} />
                        {wishlistCount > 0 && <Badge>{wishlistCount}</Badge>}
                    </Link>

                    <button
                        onClick={() => cart.setOpen(true)}
                        aria-label="Carrinho"
                        className="relative rounded-full p-2.5 hover:bg-ink/5"
                    >
                        <ShoppingBag size={20} />
                        {cart.count > 0 && <Badge>{cart.count}</Badge>}
                    </button>

                    {auth.user ? (
                        <div className="group relative">
                            <button
                                aria-label="Conta"
                                className="rounded-full p-2.5 hover:bg-ink/5"
                            >
                                <User size={20} />
                            </button>
                            <div className="invisible absolute top-full right-0 w-48 rounded-xl border border-ink/10 bg-white p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                                <p className="truncate px-3 py-2 text-xs text-ink-mute">
                                    {auth.user.email}
                                </p>
                                {auth.user.is_admin && (
                                    <Link
                                        href={dashboard()}
                                        className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-ink/5"
                                    >
                                        Painel Admin
                                    </Link>
                                )}
                                <Link
                                    href={wishlist()}
                                    className="block rounded-lg px-3 py-2 text-sm hover:bg-ink/5"
                                >
                                    Lista de desejos
                                </Link>
                                <Link
                                    href={logout()}
                                    as="button"
                                    className="block w-full rounded-lg px-3 py-2 text-left text-sm text-coral hover:bg-coral/5"
                                >
                                    Sair
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <Link
                            href={login()}
                            aria-label="Entrar"
                            className="rounded-full p-2.5 hover:bg-ink/5"
                        >
                            <User size={20} />
                        </Link>
                    )}

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Menu"
                        className="rounded-full p-2.5 hover:bg-ink/5 lg:hidden"
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {mobileOpen && (
                <ul className="border-t border-ink/10 bg-paper px-4 py-3 lg:hidden">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block rounded-lg px-3 py-2.5 font-semibold ${
                                    isActive(link.href)
                                        ? 'bg-ink text-paper'
                                        : ''
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}

function Badge({ children }: { children: ReactNode }) {
    return (
        <span className="absolute -top-0.5 -right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">
            {children}
        </span>
    );
}
