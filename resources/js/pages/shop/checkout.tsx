import { Head, Link, useForm, useHttp, usePage } from '@inertiajs/react';
import { Tag } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import Field from '@/components/field';
import PublicLayout from '@/layouts/public-layout';
import { money, useCart } from '@/lib/cart';
import { shop } from '@/routes';
import {
    coupon as couponRoute,
    store as storeCheckout,
} from '@/routes/checkout';
import type { PaymentMethod } from '@/types';

const payments: [PaymentMethod, string][] = [
    ['mpesa', 'M-Pesa'],
    ['emola', 'e-Mola'],
    ['transferencia', 'Transferência bancária'],
    ['dinheiro', 'Dinheiro na entrega'],
];

type CouponResponse = {
    valid: boolean;
    discount?: number;
    message: string;
};

export default function Checkout() {
    const cart = useCart();
    const { settings } = usePage().props;
    const [discount, setDiscount] = useState(0);
    const [couponMessage, setCouponMessage] = useState<{
        text: string;
        valid: boolean;
    } | null>(null);

    const couponRequest = useHttp<
        { code: string; subtotal: number },
        CouponResponse
    >({ code: '', subtotal: 0 });

    const { data, setData, post, processing, errors, transform } = useForm({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        address: '',
        notes: '',
        payment_method: 'mpesa' as PaymentMethod,
        coupon_code: '',
        items: [] as { id: number; qty: number }[],
    });

    const applyCoupon = async () => {
        couponRequest.transform((values) => ({
            ...values,
            subtotal: cart.subtotal,
        }));

        const response = await couponRequest.post(couponRoute().url);

        setDiscount(response.valid ? (response.discount ?? 0) : 0);
        setCouponMessage({ text: response.message, valid: response.valid });
        setData('coupon_code', response.valid ? couponRequest.data.code : '');
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        transform((values) => ({
            ...values,
            items: cart.items.map((item) => ({ id: item.id, qty: item.qty })),
        }));

        post(storeCheckout().url, { onSuccess: () => cart.clear() });
    };

    const total = Math.max(0, cart.subtotal - discount);

    if (cart.items.length === 0) {
        return (
            <PublicLayout>
                <Head title="Checkout" />
                <div className="container-x py-24 text-center">
                    <h1 className="h-display mb-2 text-3xl">
                        O carrinho está vazio
                    </h1>
                    <p className="mb-6 text-ink-mute">
                        Adicione produtos antes de finalizar a encomenda.
                    </p>
                    <Link href={shop()} className="btn-coral">
                        Ir para a loja
                    </Link>
                </div>
            </PublicLayout>
        );
    }

    return (
        <PublicLayout>
            <Head title="Checkout" />

            <div className="container-x py-12">
                <h1 className="h-display mb-8 text-3xl sm:text-4xl">
                    Finalizar encomenda
                </h1>

                <form
                    onSubmit={submit}
                    className="grid items-start gap-8 lg:grid-cols-[1fr_400px]"
                >
                    <div className="space-y-6">
                        <fieldset className="rounded-2xl border border-ink/10 bg-white p-6">
                            <legend className="px-2 font-display font-bold">
                                Os seus dados
                            </legend>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field
                                    label="Nome completo"
                                    error={errors.customer_name}
                                >
                                    <input
                                        className="input"
                                        value={data.customer_name}
                                        onChange={(event) =>
                                            setData(
                                                'customer_name',
                                                event.target.value,
                                            )
                                        }
                                        required
                                    />
                                </Field>
                                <Field
                                    label="Telefone"
                                    error={errors.customer_phone}
                                >
                                    <input
                                        className="input"
                                        value={data.customer_phone}
                                        onChange={(event) =>
                                            setData(
                                                'customer_phone',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="+258 ..."
                                        required
                                    />
                                </Field>
                            </div>

                            <div className="mt-4">
                                <Field
                                    label="Email"
                                    error={errors.customer_email}
                                >
                                    <input
                                        type="email"
                                        className="input"
                                        value={data.customer_email}
                                        onChange={(event) =>
                                            setData(
                                                'customer_email',
                                                event.target.value,
                                            )
                                        }
                                        required
                                    />
                                </Field>
                            </div>

                            <div className="mt-4">
                                <Field
                                    label="Endereço de entrega (opcional)"
                                    error={errors.address}
                                >
                                    <input
                                        className="input"
                                        value={data.address}
                                        onChange={(event) =>
                                            setData(
                                                'address',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Bairro, rua, nº..."
                                    />
                                </Field>
                            </div>

                            <div className="mt-4">
                                <Field
                                    label="Notas para a encomenda (opcional)"
                                    error={errors.notes}
                                >
                                    <textarea
                                        rows={3}
                                        className="input"
                                        value={data.notes}
                                        onChange={(event) =>
                                            setData('notes', event.target.value)
                                        }
                                        placeholder="Detalhes de personalização, cores, prazos..."
                                    />
                                </Field>
                            </div>
                        </fieldset>

                        <fieldset className="rounded-2xl border border-ink/10 bg-white p-6">
                            <legend className="px-2 font-display font-bold">
                                Método de pagamento
                            </legend>

                            <div className="grid gap-3 sm:grid-cols-2">
                                {payments.map(([value, label]) => (
                                    <label
                                        key={value}
                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition ${
                                            data.payment_method === value
                                                ? 'border-coral bg-coral/5'
                                                : 'border-ink/10 hover:border-ink/30'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value={value}
                                            checked={
                                                data.payment_method === value
                                            }
                                            onChange={() =>
                                                setData('payment_method', value)
                                            }
                                            className="accent-coral"
                                        />
                                        {label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </div>

                    <aside className="rounded-2xl border border-ink/10 bg-white p-6 lg:sticky lg:top-24">
                        <h2 className="mb-4 font-display text-lg font-bold">
                            Resumo
                        </h2>

                        <ul className="mb-4 max-h-64 space-y-3 overflow-y-auto">
                            {cart.items.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex items-center gap-3 text-sm"
                                >
                                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-paper-dim">
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt=""
                                                className="h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <span className="flex-1 truncate">
                                        {item.name}{' '}
                                        <span className="text-ink-mute">
                                            ×{item.qty}
                                        </span>
                                    </span>
                                    <span className="font-semibold">
                                        {money(
                                            item.price * item.qty,
                                            settings.currency,
                                        )}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="mb-4 flex gap-2">
                            <div className="relative flex-1">
                                <Tag
                                    size={15}
                                    className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-mute"
                                />
                                <input
                                    className="input pl-9 uppercase"
                                    placeholder="Cupão"
                                    value={couponRequest.data.code}
                                    onChange={(event) =>
                                        couponRequest.setData(
                                            'code',
                                            event.target.value,
                                        )
                                    }
                                    aria-label="Código do cupão"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={applyCoupon}
                                disabled={couponRequest.processing}
                                className="btn-outline px-4! py-2! text-xs"
                            >
                                Aplicar
                            </button>
                        </div>

                        {couponMessage && (
                            <p
                                className={`mb-3 text-xs font-semibold ${
                                    couponMessage.valid
                                        ? 'text-sky-dark'
                                        : 'text-coral'
                                }`}
                            >
                                {couponMessage.text}
                            </p>
                        )}

                        <dl className="space-y-2 border-t border-ink/10 pt-4 text-sm">
                            <div className="flex justify-between">
                                <dt className="text-ink-mute">Subtotal</dt>
                                <dd>
                                    {money(cart.subtotal, settings.currency)}
                                </dd>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between text-sky-dark">
                                    <dt>Desconto</dt>
                                    <dd>
                                        -{money(discount, settings.currency)}
                                    </dd>
                                </div>
                            )}
                            <div className="flex justify-between border-t border-ink/10 pt-3 font-display text-xl font-black">
                                <dt>Total</dt>
                                <dd>{money(total, settings.currency)}</dd>
                            </div>
                        </dl>

                        <button
                            className="btn-coral mt-5 w-full"
                            disabled={processing}
                        >
                            {processing
                                ? 'A processar...'
                                : 'Confirmar encomenda'}
                        </button>

                        {errors.items && (
                            <p className="mt-2 text-xs font-semibold text-coral">
                                {errors.items}
                            </p>
                        )}
                    </aside>
                </form>
            </div>
        </PublicLayout>
    );
}
