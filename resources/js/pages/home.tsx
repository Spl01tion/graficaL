import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Clock3,
    Palette,
    PenTool,
    ShieldCheck,
    Sparkles,
    Truck,
    Wallet,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import CmykBar from '@/components/cmyk-bar';
import ContactSection from '@/components/contact-section';
import ProductCard from '@/components/product-card';
import SectionTitle from '@/components/section-title';
import PublicLayout from '@/layouts/public-layout';
import { services, shop } from '@/routes';
import type { Product, Slider } from '@/types';

type HomeProps = {
    sliders: Slider[];
    bestSellers: Product[];
    categories: unknown[];
};

export default function Home({ sliders, bestSellers }: HomeProps) {
    return (
        <PublicLayout>
            <Head title="Início" />
            <Hero sliders={sliders} />
            <Steps />
            <Marquee />
            <Reasons />
            <BestSellers products={bestSellers} />
            <Difference />
            <ContactSection />
        </PublicLayout>
    );
}

/* ---------- Hero / Slider ---------- */

const fallbackSlide: Slider = {
    id: 0,
    title: 'Da ideia ao papel, sem fricção',
    subtitle: 'Impressão profissional, design e branding.',
    image: null,
    cta_text: 'Explorar a loja',
    cta_link: '/shop',
    sort: 0,
    is_active: true,
};

function Hero({ sliders }: { sliders: Slider[] }) {
    const slides = sliders.length ? sliders : [fallbackSlide];
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(
            () => setCurrent((value) => (value + 1) % slides.length),
            6000,
        );

        return () => clearInterval(timer);
    }, [slides.length]);

    const slide = slides[current];

    return (
        <section className="relative overflow-hidden bg-ink text-paper">
            <div
                className="halftone absolute inset-0 text-paper/[0.06]"
                aria-hidden="true"
            />
            <PulseCircle
                className="top-[15%] left-[8%]"
                color="#00B3E6"
                size={120}
                delay="0s"
            />
            <PulseCircle
                className="top-[10%] right-[12%]"
                color="#E6007E"
                size={90}
                delay="1s"
            />
            <PulseCircle
                className="bottom-[18%] left-[20%]"
                color="#FFCC00"
                size={70}
                delay="2s"
            />
            <PulseCircle
                className="right-[25%] bottom-[10%]"
                color="#00B3E6"
                size={100}
                delay="0.5s"
            />

            <div className="container-x relative grid min-h-svh items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
                <div>
                    <p className="eyebrow mb-4 text-sand">
                        Impressão · Design · Branding
                    </p>
                    <h1 className="h-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                        {slide.title}
                    </h1>
                    {slide.subtitle && (
                        <p className="mt-5 max-w-md text-lg text-paper/70">
                            {slide.subtitle}
                        </p>
                    )}

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href={slide.cta_link || shop().url}
                            className="btn-coral"
                        >
                            {slide.cta_text || 'Explorar a loja'}{' '}
                            <ArrowRight size={16} />
                        </Link>
                        <Link
                            href={services()}
                            className="btn border-2 border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink"
                        >
                            Os nossos serviços
                        </Link>
                    </div>

                    {slides.length > 1 && (
                        <div className="mt-10 flex items-center gap-3">
                            <button
                                onClick={() =>
                                    setCurrent(
                                        (current - 1 + slides.length) %
                                            slides.length,
                                    )
                                }
                                aria-label="Slide anterior"
                                className="grid h-10 w-10 place-items-center rounded-full border border-paper/30 hover:bg-paper/10"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <div className="flex gap-2">
                                {slides.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrent(index)}
                                        aria-label={`Ir para slide ${index + 1}`}
                                        className={`h-2 rounded-full transition-all ${
                                            index === current
                                                ? 'w-8 bg-sand'
                                                : 'w-2 bg-paper/30'
                                        }`}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={() =>
                                    setCurrent((current + 1) % slides.length)
                                }
                                aria-label="Próximo slide"
                                className="grid h-10 w-10 place-items-center rounded-full border border-paper/30 hover:bg-paper/10"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>

                <div
                    className="relative hidden h-[420px] lg:block"
                    aria-hidden="true"
                >
                    <FloatCard
                        className="top-6 left-0 w-52 rotate-[-4deg]"
                        delay="0s"
                        img="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=500&q=70"
                        label="T-shirts"
                    />
                    <FloatCard
                        className="top-0 right-2 w-44 rotate-[5deg]"
                        delay="1.2s"
                        img="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=70"
                        label="Chapéus"
                    />
                    <FloatCard
                        className="bottom-0 left-16 w-44 rotate-[3deg]"
                        delay="2s"
                        img="https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=500&q=70"
                        label="Stickers"
                    />
                    <FloatCard
                        className="right-10 bottom-10 w-52 rotate-[-5deg]"
                        delay="0.7s"
                        img="https://images.unsplash.com/photo-1588412079929-790b9f593d8e?auto=format&fit=crop&w=500&q=70"
                        label="Banners"
                    />
                </div>
            </div>

            <CmykBar />
        </section>
    );
}

type PulseCircleProps = {
    className: string;
    color: string;
    size: number;
    delay: string;
};

function PulseCircle({ className, color, size, delay }: PulseCircleProps) {
    return (
        <div
            className={`absolute ${className}`}
            style={{ width: size, height: size }}
            aria-hidden="true"
        >
            <span
                className="absolute inset-0 animate-pulse-ring rounded-full"
                style={{ background: color, animationDelay: delay }}
            />
            <span
                className="absolute inset-[30%] rounded-full opacity-80"
                style={{ background: color }}
            />
        </div>
    );
}

function FloatCard({
    className,
    img,
    label,
    delay,
}: {
    className: string;
    img: string;
    label: string;
    delay: string;
}) {
    return (
        <figure
            className={`absolute animate-float-y overflow-hidden rounded-2xl border border-paper/15 bg-paper/5 shadow-2xl backdrop-blur ${className}`}
            style={{ animationDelay: delay }}
        >
            <img
                src={img}
                alt=""
                className="aspect-4/3 w-full object-cover"
                loading="lazy"
            />
            <figcaption className="px-3 py-2 font-mono text-[11px] tracking-widest text-paper/70 uppercase">
                {label}
            </figcaption>
        </figure>
    );
}

/* ---------- Como funciona ---------- */

function Steps() {
    const steps = [
        {
            n: '1',
            title: 'Selecione o produto',
            text: 'Explore a loja e escolha entre cartões, banners, vestuário, livros e muito mais.',
            img: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=700&q=70',
            color: 'bg-sky',
        },
        {
            n: '2',
            title: 'Defina o design',
            text: 'Envie a sua arte pronta ou deixe a nossa equipa de design criar do zero consigo.',
            img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=700&q=70',
            color: 'bg-coral',
        },
        {
            n: '3',
            title: 'Deixe o resto connosco',
            text: 'Produzimos, controlamos a qualidade e entregamos no prazo combinado.',
            img: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=700&q=70',
            color: 'bg-sand',
        },
    ];

    return (
        <section className="container-x py-20">
            <SectionTitle
                eyebrow="Como funciona"
                title="Concretize as suas ideias com a Gráfica Lifei"
                center
            >
                Três passos simples entre a ideia na sua cabeça e o produto nas
                suas mãos.
            </SectionTitle>

            <div className="grid gap-6 md:grid-cols-3">
                {steps.map((step) => (
                    <article
                        key={step.n}
                        className="group overflow-hidden rounded-2xl border border-ink/10 bg-white transition hover:shadow-xl hover:shadow-ink/5"
                    >
                        <div className="relative aspect-4/3 overflow-hidden">
                            <img
                                src={step.img}
                                alt={step.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <span
                                className={`absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-full font-display text-lg font-black ${step.color} ${
                                    step.color === 'bg-sand'
                                        ? 'text-ink'
                                        : 'text-white'
                                }`}
                            >
                                {step.n}
                            </span>
                        </div>
                        <div className="p-6">
                            <h3 className="h-display mb-2 text-xl">
                                {step.title}
                            </h3>
                            <p className="text-sm text-ink-mute">{step.text}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

/* ---------- Marquee ---------- */

function Marquee() {
    const words = [
        'Notepads',
        'Placas',
        'Livros',
        'Flyers',
        'Calendários',
        'Postais',
        'Roll-up banners',
        'Cartões de visita',
        'Catálogos',
        'Stickers',
        'Convites',
        'Menus',
    ];

    return (
        <div
            className="overflow-hidden bg-gradient-to-r from-sky via-[#8B2FBF] to-coral py-4"
            aria-hidden="true"
        >
            <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
                {[...words, ...words].map((word, index) => (
                    <span
                        key={index}
                        className="flex items-center gap-8 font-display text-lg font-bold tracking-wide text-white uppercase"
                    >
                        {word}{' '}
                        <span className="h-2 w-2 rounded-full bg-sand" />
                    </span>
                ))}
            </div>
        </div>
    );
}

/* ---------- Motivos ---------- */

function Reasons() {
    const reasons: {
        icon: ComponentType<{ size?: number }>;
        title: string;
        text: string;
    }[] = [
        {
            icon: Clock3,
            title: 'Prazos que se cumprem',
            text: 'Produção rápida com datas de entrega claras desde o primeiro orçamento.',
        },
        {
            icon: ShieldCheck,
            title: 'Qualidade verificada',
            text: 'Prova de cor e controlo de qualidade em cada trabalho antes de sair da gráfica.',
        },
        {
            icon: Wallet,
            title: 'Preços transparentes',
            text: 'Orçamentos sem surpresas e descontos reais em quantidade.',
        },
        {
            icon: Truck,
            title: 'Entrega em Maputo',
            text: 'Levamos a sua encomenda até si, ou levante na loja quando preferir.',
        },
    ];

    return (
        <section className="container-x py-20">
            <SectionTitle
                eyebrow="Porquê a Lifei"
                title="Motivos para começar a imprimir connosco"
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {reasons.map((reason) => (
                    <article
                        key={reason.title}
                        className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-coral/40 hover:shadow-lg hover:shadow-coral/5"
                    >
                        <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-ink text-sand">
                            <reason.icon size={22} />
                        </span>
                        <h3 className="mb-2 font-display text-lg font-bold">
                            {reason.title}
                        </h3>
                        <p className="text-sm text-ink-mute">{reason.text}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

/* ---------- Mais vendidos ---------- */

function BestSellers({ products }: { products: Product[] }) {
    return (
        <section className="bg-paper-dim py-20">
            <div className="container-x">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <SectionTitle eyebrow="A loja" title="Os mais vendidos" />
                    <Link href={shop()} className="btn-outline mb-10">
                        Ver toda a loja <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------- Diferença ---------- */

function Difference() {
    const points: {
        icon: ComponentType<{ size?: number }>;
        title: string;
        text: string;
    }[] = [
        {
            icon: PenTool,
            title: 'Design interno',
            text: 'Não imprimimos apenas: desenhamos. A equipa de design acompanha o seu ficheiro do rascunho à máquina.',
        },
        {
            icon: Palette,
            title: 'Cor calibrada',
            text: 'Perfis CMYK calibrados para que o que aprova no ecrã seja o que recebe em papel.',
        },
        {
            icon: Sparkles,
            title: 'Acabamentos premium',
            text: 'Laminação, verniz UV, corte especial e bordados — detalhes que elevam a sua marca.',
        },
    ];

    const badgeColors = ['bg-sky', 'bg-coral', 'bg-sand text-ink'];

    return (
        <section className="relative overflow-hidden bg-ink py-20 text-paper">
            <div
                className="halftone absolute inset-0 text-paper/[0.05]"
                aria-hidden="true"
            />

            <div className="container-x relative">
                <SectionTitle
                    eyebrow="A diferença"
                    title="O que diferencia a Gráfica Lifei"
                    center
                >
                    <span className="text-paper/60">
                        Uma gráfica que pensa como um estúdio de design.
                    </span>
                </SectionTitle>

                <div className="grid gap-6 md:grid-cols-3">
                    {points.map((point, index) => (
                        <article
                            key={point.title}
                            className="rounded-2xl border border-paper/10 bg-paper/5 p-7 backdrop-blur"
                        >
                            <span
                                className={`mb-4 grid h-12 w-12 place-items-center rounded-xl ${badgeColors[index]}`}
                            >
                                <point.icon size={22} />
                            </span>
                            <h3 className="mb-2 font-display text-lg font-bold">
                                {point.title}
                            </h3>
                            <p className="text-sm text-paper/60">
                                {point.text}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
