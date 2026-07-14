import { Head, Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import CmykBar from '@/components/cmyk-bar';
import SectionTitle from '@/components/section-title';
import PublicLayout from '@/layouts/public-layout';
import { contact } from '@/routes';

const stats: [string, string][] = [
    ['+8', 'anos de experiência'],
    ['+1.2k', 'clientes servidos'],
    ['48h', 'prazo médio'],
];

export default function About() {
    return (
        <PublicLayout>
            <Head title="Sobre nós" />

            <section className="relative overflow-hidden bg-ink py-16 text-paper">
                <div
                    className="halftone absolute inset-0 text-paper/[0.06]"
                    aria-hidden="true"
                />
                <div className="container-x relative">
                    <p className="eyebrow mb-3 text-sand">Sobre nós</p>
                    <h1 className="h-display max-w-2xl text-4xl sm:text-5xl">
                        Uma gráfica com alma de estúdio
                    </h1>
                </div>
                <CmykBar className="absolute bottom-0" />
            </section>

            <section className="container-x grid items-center gap-10 py-20 lg:grid-cols-2">
                <img
                    src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=70"
                    alt="Equipa da Gráfica Lifei em produção"
                    className="rounded-2xl border border-ink/10 object-cover"
                />

                <div>
                    <SectionTitle
                        eyebrow="A nossa história"
                        title="Da ideia ao papel desde o primeiro dia"
                    />

                    <div className="space-y-4 text-ink-mute">
                        <p>
                            A Gráfica Lifei nasceu em Maputo com uma convicção
                            simples: imprimir bem não chega. Cada trabalho que
                            sai das nossas máquinas passa primeiro por olhos de
                            designer — cor calibrada, tipografia cuidada,
                            acabamento certo.
                        </p>
                        <p>
                            Hoje servimos desde o empreendedor que precisa dos
                            primeiros 100 cartões de visita até empresas que
                            confiam em nós todo o seu material de marca, eventos
                            e merchandising.
                        </p>
                        <p>
                            Trabalhamos com prazos claros, orçamentos
                            transparentes e uma regra de ouro: o que aprova no
                            ecrã é o que recebe nas mãos.
                        </p>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-4">
                        {stats.map(([value, label]) => (
                            <div
                                key={label}
                                className="rounded-2xl border border-ink/10 bg-white p-4 text-center"
                            >
                                <p className="font-display text-2xl font-black text-coral">
                                    {value}
                                </p>
                                <p className="text-xs text-ink-mute">{label}</p>
                            </div>
                        ))}
                    </div>

                    <Link href={contact()} className="btn-ink mt-8">
                        Fale connosco <ArrowRight size={15} />
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}
