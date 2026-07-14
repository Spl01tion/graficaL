import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Field from '@/components/field';
import PublicLayout from '@/layouts/public-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(store().url);
    };

    return (
        <PublicLayout>
            <Head title="Entrar" />

            <div className="container-x max-w-md py-16">
                <h1 className="h-display mb-2 text-3xl">Entrar</h1>
                <p className="mb-8 text-sm text-ink-mute">
                    Aceda à sua conta para acompanhar encomendas e a lista de
                    desejos.
                </p>

                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-2xl border border-ink/10 bg-white p-7"
                >
                    <Field label="Email" error={errors.email}>
                        <input
                            type="email"
                            className="input"
                            value={data.email}
                            onChange={(event) =>
                                setData('email', event.target.value)
                            }
                            required
                            autoFocus
                        />
                    </Field>

                    <Field label="Palavra-passe" error={errors.password}>
                        <input
                            type="password"
                            className="input"
                            value={data.password}
                            onChange={(event) =>
                                setData('password', event.target.value)
                            }
                            required
                        />
                    </Field>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(event) =>
                                setData('remember', event.target.checked)
                            }
                            className="accent-coral"
                        />
                        Manter sessão iniciada
                    </label>

                    <button
                        className="btn-coral w-full"
                        disabled={processing}
                    >
                        {processing ? 'A entrar...' : 'Entrar'}
                    </button>

                    <p className="text-center text-sm text-ink-mute">
                        Não tem conta?{' '}
                        <Link
                            href={register()}
                            className="font-semibold text-coral hover:underline"
                        >
                            Registe-se
                        </Link>
                    </p>
                </form>
            </div>
        </PublicLayout>
    );
}
