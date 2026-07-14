import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    Flag,
    Lightbulb,
    PenTool,
    Printer,
} from 'lucide-react';
import type { ComponentType } from 'react';
import CmykBar from '@/components/cmyk-bar';
import PublicLayout from '@/layouts/public-layout';
import { contact } from '@/routes';

type Service = {
    icon: ComponentType<{ size?: number }>;
    color: string;
    title: string;
    text: string;
    img: string;
    items: string[];
};

const services: Service[] = [
    {
        icon: Printer,
        color: 'bg-sky',
        title: 'Impressão',
        text: 'Impressão digital e offset para todo o tipo de material: cartões de visita, flyers, cartazes, calendários, convites, menus e papelaria corporativa completa.',
        img: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=900&q=70',
        items: [
            'Cartões e papelaria',
            'Flyers e cartazes',
            'Calendários e convites',
        ],
    },
    {
        icon: Flag,
        color: 'bg-coral',
        title: 'Design de Banner & Impressão',
        text: 'Banners em lona, roll-ups, backdrops e sinalética de grande formato — do desenho da arte à instalação, para eventos, lojas e fachadas.',
        img: 'https://images.unsplash.com/photo-1588412079929-790b9f593d8e?auto=format&fit=crop&w=900&q=70',
        items: [
            'Lonas e roll-ups',
            'Backdrops de eventos',
            'Sinalética exterior',
        ],
    },
    {
        icon: BookOpen,
        color: 'bg-sand',
        title: 'Impressão de Capas de Livro',
        text: 'Capas e miolos para livros, teses, catálogos e revistas, com acabamentos em brochura, agrafado ou capa dura e laminações à escolha.',
        img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=900&q=70',
        items: [
            'Livros e teses',
            'Catálogos e revistas',
            'Capa dura e brochura',
        ],
    },
    {
        icon: PenTool,
        color: 'bg-ink',
        title: 'Serviços de Design',
        text: 'A nossa equipa cria logótipos, artes para redes sociais, embalagens e todo o material gráfico da sua marca, pronto para produção.',
        img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=70',
        items: [
            'Logótipos e identidade',
            'Artes para redes sociais',
            'Embalagens e rótulos',
        ],
    },
    {
        icon: Lightbulb,
        color: 'bg-sky',
        title: 'Estratégias de Branding',
        text: 'Mais do que um logo: posicionamento, manual de marca, tom de voz e aplicação consistente em todos os pontos de contacto do seu negócio.',
        img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=70',
        items: ['Manual de marca', 'Posicionamento', 'Aplicações de marca'],
    },
];

export default function Services() {
    return (
        <PublicLayout>
            <Head title="Serviços" />

            <section className="relative overflow-hidden bg-ink py-16 text-paper">
                <div
                    className="halftone absolute inset-0 text-paper/[0.06]"
                    aria-hidden="true"
                />
                <div className="container-x relative">
                    <p className="eyebrow mb-3 text-sand">Serviços</p>
                    <h1 className="h-display max-w-2xl text-4xl sm:text-5xl">
                        Tudo o que a sua marca precisa, debaixo do mesmo tecto
                    </h1>
                </div>
                <CmykBar className="absolute bottom-0" />
            </section>

            <section className="container-x space-y-16 py-20">
                {services.map((service, index) => (
                    <article
                        key={service.title}
                        className={`grid items-center gap-8 lg:grid-cols-2 ${
                            index % 2 ? 'lg:[&>div:first-child]:order-2' : ''
                        }`}
                    >
                        <div className="overflow-hidden rounded-2xl border border-ink/10">
                            <img
                                src={service.img}
                                alt={service.title}
                                loading="lazy"
                                className="aspect-16/10 w-full object-cover"
                            />
                        </div>
                        <div>
                            <span
                                className={`mb-4 grid h-12 w-12 place-items-center rounded-xl text-white ${service.color} ${
                                    service.color === 'bg-sand'
                                        ? 'text-ink!'
                                        : ''
                                }`}
                            >
                                <service.icon size={22} />
                            </span>
                            <h2 className="h-display mb-3 text-2xl sm:text-3xl">
                                {service.title}
                            </h2>
                            <p className="mb-5 text-ink-mute">{service.text}</p>
                            <ul className="mb-6 space-y-2">
                                {service.items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2.5 text-sm font-semibold"
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-coral" />{' '}
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href={contact()} className="btn-ink">
                                Pedir orçamento <ArrowRight size={15} />
                            </Link>
                        </div>
                    </article>
                ))}
            </section>
        </PublicLayout>
    );
}
