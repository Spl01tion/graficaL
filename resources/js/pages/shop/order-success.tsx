import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import { money } from '@/lib/cart';
import { shop } from '@/routes';
import type { Order } from '@/types';

export default function OrderSuccess({ order }: { order: Order }) {
    const { settings } = usePage().props;

    return (
        <PublicLayout>
            <Head title="Encomenda confirmada" />

            <div className="container-x max-w-2xl py-20 text-center">
                <CheckCircle2 size={56} className="mx-auto mb-4 text-sky" />
                <h1 className="h-display mb-2 text-3xl sm:text-4xl">
                    Encomenda recebida!
                </h1>
                <p className="mb-8 text-ink-mute">
                    Obrigado, {order.customer_name.split(' ')[0]}. Entraremos em
                    contacto para confirmar os detalhes e o pagamento.
                </p>

                <div className="rounded-2xl border border-ink/10 bg-white p-6 text-left">
                    <p className="mb-4 font-mono text-sm">
                        Código:{' '}
                        <span className="font-bold text-coral">
                            {order.code}
                        </span>
                    </p>

                    <ul className="space-y-2 border-t border-ink/10 pt-4 text-sm">
                        {order.items.map((item) => (
                            <li key={item.id} className="flex justify-between">
                                <span>
                                    {item.product_name} ×{item.qty}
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

                    <dl className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-sm">
                        <div className="flex justify-between">
                            <dt className="text-ink-mute">Subtotal</dt>
                            <dd>{money(order.subtotal, settings.currency)}</dd>
                        </div>
                        {order.discount > 0 && (
                            <div className="flex justify-between text-sky-dark">
                                <dt>Desconto</dt>
                                <dd>
                                    -{money(order.discount, settings.currency)}
                                </dd>
                            </div>
                        )}
                        <div className="flex justify-between font-display text-lg font-black">
                            <dt>Total</dt>
                            <dd>{money(order.total, settings.currency)}</dd>
                        </div>
                    </dl>
                </div>

                <Link href={shop()} className="btn-ink mt-8">
                    Continuar a comprar
                </Link>
            </div>
        </PublicLayout>
    );
}
