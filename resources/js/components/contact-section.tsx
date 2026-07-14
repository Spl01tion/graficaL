import { useForm, usePage } from '@inertiajs/react';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import type { ComponentType, FormEvent, ReactNode } from 'react';
import Field from '@/components/field';
import SectionTitle from '@/components/section-title';
import { FacebookIcon, InstagramIcon } from '@/components/social-icons';
import { submit as submitContact } from '@/routes/contact';

export default function ContactSection() {
    const { settings } = usePage().props;
    const { data, setData, post, processing, errors, reset, wasSuccessful } =
        useForm({
            name: '',
            email: '',
            phone: '',
            message: '',
        });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(submitContact().url, {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <section className="container-x py-20" id="contacto">
            <SectionTitle
                eyebrow="Fale connosco"
                title="Vamos imprimir a sua próxima ideia?"
            />

            <div className="grid gap-10 lg:grid-cols-2">
                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-2xl border border-ink/10 bg-white p-7"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Nome" error={errors.name}>
                            <input
                                className="input"
                                value={data.name}
                                onChange={(event) =>
                                    setData('name', event.target.value)
                                }
                                placeholder="O seu nome"
                                required
                            />
                        </Field>
                        <Field label="Telefone" error={errors.phone}>
                            <input
                                className="input"
                                value={data.phone}
                                onChange={(event) =>
                                    setData('phone', event.target.value)
                                }
                                placeholder="+258 ..."
                            />
                        </Field>
                    </div>

                    <Field label="Email" error={errors.email}>
                        <input
                            type="email"
                            className="input"
                            value={data.email}
                            onChange={(event) =>
                                setData('email', event.target.value)
                            }
                            placeholder="email@exemplo.com"
                            required
                        />
                    </Field>

                    <Field label="Mensagem" error={errors.message}>
                        <textarea
                            rows={5}
                            className="input"
                            value={data.message}
                            onChange={(event) =>
                                setData('message', event.target.value)
                            }
                            placeholder="Conte-nos o que precisa de imprimir..."
                            required
                        />
                    </Field>

                    <button
                        className="btn-coral w-full"
                        disabled={processing}
                    >
                        <Send size={15} />{' '}
                        {processing ? 'A enviar...' : 'Enviar mensagem'}
                    </button>

                    {wasSuccessful && (
                        <p className="text-center text-sm font-semibold text-sky-dark">
                            Mensagem enviada. Obrigado!
                        </p>
                    )}
                </form>

                <div className="space-y-5">
                    <div className="space-y-4 rounded-2xl border border-ink/10 bg-white p-7">
                        <Info icon={MapPin} label="Morada">
                            {settings.address}
                        </Info>
                        <Info icon={Phone} label="Telefone">
                            <a
                                href={`tel:${settings.phone}`}
                                className="hover:text-coral"
                            >
                                {settings.phone}
                            </a>
                        </Info>
                        <Info icon={Mail} label="Email">
                            <a
                                href={`mailto:${settings.email}`}
                                className="hover:text-coral"
                            >
                                {settings.email}
                            </a>
                        </Info>

                        <div className="flex gap-2 pt-1">
                            {settings.facebook && (
                                <SocialLink
                                    href={settings.facebook}
                                    label="Facebook"
                                >
                                    <FacebookIcon size={16} />
                                </SocialLink>
                            )}
                            {settings.instagram && (
                                <SocialLink
                                    href={settings.instagram}
                                    label="Instagram"
                                >
                                    <InstagramIcon size={16} />
                                </SocialLink>
                            )}
                            {settings.whatsapp && (
                                <SocialLink
                                    href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                                    label="WhatsApp"
                                >
                                    <MessageCircle size={16} />
                                </SocialLink>
                            )}
                        </div>
                    </div>

                    <iframe
                        title="Mapa — Gráfica Lifei"
                        src={`https://www.google.com/maps?q=${encodeURIComponent(settings.address ?? 'Maputo')}&output=embed`}
                        className="h-64 w-full rounded-2xl border border-ink/10"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
}

type InfoProps = {
    icon: ComponentType<{ size?: number }>;
    label: string;
    children: ReactNode;
};

function Info({ icon: Icon, label, children }: InfoProps) {
    return (
        <div className="flex gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-sand">
                <Icon size={17} />
            </span>
            <div>
                <p className="font-mono text-[11px] tracking-widest text-ink-mute uppercase">
                    {label}
                </p>
                <p className="text-sm font-semibold">{children}</p>
            </div>
        </div>
    );
}

function SocialLink({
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
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:border-coral hover:bg-coral hover:text-white"
        >
            {children}
        </a>
    );
}
