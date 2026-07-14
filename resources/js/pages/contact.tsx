import { Head } from '@inertiajs/react';
import CmykBar from '@/components/cmyk-bar';
import ContactSection from '@/components/contact-section';
import PublicLayout from '@/layouts/public-layout';

export default function Contact() {
    return (
        <PublicLayout>
            <Head title="Contacto" />

            <section className="relative overflow-hidden bg-ink py-16 text-paper">
                <div
                    className="halftone absolute inset-0 text-paper/[0.06]"
                    aria-hidden="true"
                />
                <div className="container-x relative">
                    <p className="eyebrow mb-3 text-sand">Contacto</p>
                    <h1 className="h-display max-w-2xl text-4xl sm:text-5xl">
                        Estamos a um clique (ou uma chamada) de distância
                    </h1>
                </div>
                <CmykBar className="absolute bottom-0" />
            </section>

            <ContactSection />
        </PublicLayout>
    );
}
