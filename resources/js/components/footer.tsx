import { Link, usePage } from '@inertiajs/react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import CmykBar from '@/components/cmyk-bar';
import Logo from '@/components/logo';
import { FacebookIcon, InstagramIcon } from '@/components/social-icons';
import {
    about,
    checkout,
    contact,
    home,
    login,
    services,
    shop,
    wishlist,
} from '@/routes';

export default function Footer() {
    const { settings } = usePage().props;

    return (
        <footer className="bg-ink text-paper">
            <CmykBar />

            <div className="container-x grid gap-10 py-14 md:grid-cols-4">
                <div className="space-y-4">
                    <Logo light />
                    <p className="text-sm text-paper/60">
                        Impressão, design e branding em Maputo. Da ideia ao
                        papel — e a tudo o resto.
                    </p>
                    <div className="flex gap-2">
                        {settings.facebook && (
                            <Social href={settings.facebook} label="Facebook">
                                <FacebookIcon size={16} />
                            </Social>
                        )}
                        {settings.instagram && (
                            <Social href={settings.instagram} label="Instagram">
                                <InstagramIcon size={16} />
                            </Social>
                        )}
                        {settings.whatsapp && (
                            <Social
                                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                                label="WhatsApp"
                            >
                                <MessageCircle size={16} />
                            </Social>
                        )}
                    </div>
                </div>

                <FooterColumn
                    title="Navegação"
                    links={[
                        [home().url, 'Início'],
                        [shop().url, 'Shop'],
                        [services().url, 'Serviços'],
                        [about().url, 'Sobre'],
                    ]}
                />

                <FooterColumn
                    title="Ajuda"
                    links={[
                        [contact().url, 'Contacto'],
                        [checkout().url, 'Checkout'],
                        [wishlist().url, 'Lista de desejos'],
                        [login().url, 'A minha conta'],
                    ]}
                />

                <div>
                    <h3 className="mb-4 font-display font-bold tracking-wide text-sand uppercase">
                        Contacto
                    </h3>
                    <ul className="space-y-3 text-sm text-paper/70">
                        <li className="flex gap-2.5">
                            <MapPin
                                size={16}
                                className="mt-0.5 shrink-0 text-sky"
                            />{' '}
                            {settings.address}
                        </li>
                        <li className="flex gap-2.5">
                            <Phone size={16} className="shrink-0 text-sky" />
                            <a
                                href={`tel:${settings.phone}`}
                                className="hover:text-paper"
                            >
                                {settings.phone}
                            </a>
                        </li>
                        <li className="flex gap-2.5">
                            <Mail size={16} className="shrink-0 text-sky" />
                            <a
                                href={`mailto:${settings.email}`}
                                className="hover:text-paper"
                            >
                                {settings.email}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/40">
                © {new Date().getFullYear()} Gráfica Lifei. Todos os direitos
                reservados.
            </div>
        </footer>
    );
}

function Social({
    href,
    label,
    children,
}: {
    href: string;
    label: string;
    children: ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="grid h-9 w-9 place-items-center rounded-full border border-paper/20 transition hover:border-coral hover:bg-coral"
        >
            {children}
        </a>
    );
}

function FooterColumn({
    title,
    links,
}: {
    title: string;
    links: [string, string][];
}) {
    return (
        <div>
            <h3 className="mb-4 font-display font-bold tracking-wide text-sand uppercase">
                {title}
            </h3>
            <ul className="space-y-2.5 text-sm">
                {links.map(([href, label]) => (
                    <li key={href}>
                        <Link
                            href={href}
                            className="text-paper/70 transition hover:text-paper"
                        >
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
