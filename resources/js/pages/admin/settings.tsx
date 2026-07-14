import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Field from '@/components/field';
import AdminLayout from '@/layouts/admin-layout';
import { update } from '@/routes/admin/settings';
import type { Settings as SiteSettings } from '@/types';

export default function Settings({ settings }: { settings: SiteSettings }) {
    const { data, setData, post, processing, errors } = useForm({
        site_name: settings.site_name ?? '',
        promo_text: settings.promo_text ?? '',
        phone: settings.phone ?? '',
        email: settings.email ?? '',
        address: settings.address ?? '',
        facebook: settings.facebook ?? '',
        instagram: settings.instagram ?? '',
        whatsapp: settings.whatsapp ?? '',
        currency: settings.currency ?? 'MT',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(update().url, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Definições">
            <Head title="Admin — Definições" />

            <form onSubmit={submit} className="max-w-2xl space-y-6">
                <fieldset className="space-y-4 rounded-2xl border border-ink/10 bg-white p-6">
                    <legend className="px-2 font-display font-bold">
                        Site
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Nome do site" error={errors.site_name}>
                            <input
                                className="input"
                                value={data.site_name}
                                onChange={(event) =>
                                    setData('site_name', event.target.value)
                                }
                            />
                        </Field>
                        <Field label="Moeda" error={errors.currency}>
                            <input
                                className="input"
                                value={data.currency}
                                onChange={(event) =>
                                    setData('currency', event.target.value)
                                }
                            />
                        </Field>
                    </div>

                    <Field
                        label="Texto promocional (strip do topo)"
                        error={errors.promo_text}
                    >
                        <input
                            className="input"
                            value={data.promo_text}
                            onChange={(event) =>
                                setData('promo_text', event.target.value)
                            }
                        />
                    </Field>
                </fieldset>

                <fieldset className="space-y-4 rounded-2xl border border-ink/10 bg-white p-6">
                    <legend className="px-2 font-display font-bold">
                        Contacto
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Telefone" error={errors.phone}>
                            <input
                                className="input"
                                value={data.phone}
                                onChange={(event) =>
                                    setData('phone', event.target.value)
                                }
                            />
                        </Field>
                        <Field label="Email" error={errors.email}>
                            <input
                                type="email"
                                className="input"
                                value={data.email}
                                onChange={(event) =>
                                    setData('email', event.target.value)
                                }
                            />
                        </Field>
                    </div>

                    <Field label="Morada" error={errors.address}>
                        <input
                            className="input"
                            value={data.address}
                            onChange={(event) =>
                                setData('address', event.target.value)
                            }
                        />
                    </Field>
                </fieldset>

                <fieldset className="space-y-4 rounded-2xl border border-ink/10 bg-white p-6">
                    <legend className="px-2 font-display font-bold">
                        Redes sociais
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Facebook (URL)" error={errors.facebook}>
                            <input
                                className="input"
                                value={data.facebook}
                                onChange={(event) =>
                                    setData('facebook', event.target.value)
                                }
                            />
                        </Field>
                        <Field label="Instagram (URL)" error={errors.instagram}>
                            <input
                                className="input"
                                value={data.instagram}
                                onChange={(event) =>
                                    setData('instagram', event.target.value)
                                }
                            />
                        </Field>
                    </div>

                    <Field label="WhatsApp (número)" error={errors.whatsapp}>
                        <input
                            className="input"
                            placeholder="+258..."
                            value={data.whatsapp}
                            onChange={(event) =>
                                setData('whatsapp', event.target.value)
                            }
                        />
                    </Field>
                </fieldset>

                <button className="btn-coral" disabled={processing}>
                    {processing ? 'A guardar...' : 'Guardar definições'}
                </button>
            </form>
        </AdminLayout>
    );
}
