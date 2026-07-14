import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Field from '@/components/field';
import PublicLayout from '@/layouts/public-layout';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(store().url);
    };

    return (
        <PublicLayout>
            <Head title="Criar conta" />

            <div className="container-x max-w-md py-16">
                <h1 className="h-display mb-2 text-3xl">Criar conta</h1>
                <p className="mb-8 text-sm text-ink-mute">
                    Registe-se para encomendar mais rápido e guardar os seus
                    favoritos.
                </p>

                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-2xl border border-ink/10 bg-white p-7"
                >
                    <Field label="Nome" error={errors.name}>
                        <input
                            className="input"
                            value={data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                            required
                            autoFocus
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
                            required
                        />
                    </Field>

                    <Field label="Telefone (opcional)" error={errors.phone}>
                        <input
                            className="input"
                            value={data.phone}
                            onChange={(event) =>
                                setData('phone', event.target.value)
                            }
                            placeholder="+258 ..."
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

                    <Field label="Confirmar palavra-passe">
                        <input
                            type="password"
                            className="input"
                            value={data.password_confirmation}
                            onChange={(event) =>
                                setData(
                                    'password_confirmation',
                                    event.target.value,
                                )
                            }
                            required
                        />
                    </Field>

                    <button
                        className="btn-coral w-full"
                        disabled={processing}
                    >
                        {processing ? 'A criar...' : 'Criar conta'}
                    </button>

                    <p className="text-center text-sm text-ink-mute">
                        Já tem conta?{' '}
                        <Link
                            href={login()}
                            className="font-semibold text-coral hover:underline"
                        >
                            Entrar
                        </Link>
                    </p>
                </form>
            </div>
        </PublicLayout>
    );
}
