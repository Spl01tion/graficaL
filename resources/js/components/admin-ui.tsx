import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import type { OrderStatus } from '@/types';

/** Every order status, in the order production actually moves through them. */
export const statusOptions: OrderStatus[] = [
    'pendente',
    'confirmado',
    'em_producao',
    'pronto',
    'entregue',
    'cancelado',
];

type ModalProps = {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    wide?: boolean;
};

export function Modal({
    open,
    onClose,
    title,
    children,
    wide = false,
}: ModalProps) {
    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4"
            onClick={onClose}
        >
            <div
                className={`max-h-[90vh] w-full overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ${
                    wide ? 'max-w-2xl' : 'max-w-lg'
                }`}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold">{title}</h2>
                    <button
                        onClick={onClose}
                        aria-label="Fechar"
                        className="rounded-full p-1.5 hover:bg-ink/5"
                    >
                        <X size={18} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

export function Table({
    head,
    children,
}: {
    head: string[];
    children: ReactNode;
}) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-ink/10 text-left">
                        {head.map((heading, index) => (
                            <th
                                key={index}
                                className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider whitespace-nowrap text-ink-mute uppercase"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-ink/5">{children}</tbody>
            </table>
        </div>
    );
}

type ToggleProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
};

export function Toggle({ checked, onChange, label }: ToggleProps) {
    return (
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label || 'Alternar'}
                onClick={() => onChange(!checked)}
                className={`h-6 w-11 rounded-full p-0.5 transition ${checked ? 'bg-coral' : 'bg-ink/20'}`}
            >
                <span
                    className={`block h-5 w-5 rounded-full bg-white transition ${checked ? 'translate-x-5' : ''}`}
                />
            </button>
            {label}
        </label>
    );
}

const statusStyles: Record<OrderStatus, string> = {
    pendente: 'bg-sand/20 text-sand-dark',
    confirmado: 'bg-sky/15 text-sky-dark',
    em_producao: 'bg-coral/10 text-coral',
    pronto: 'bg-sky/15 text-sky-dark',
    entregue: 'bg-ink/10 text-ink',
    cancelado: 'bg-coral/10 text-coral-dark',
};

export function StatusBadge({ status }: { status: OrderStatus }) {
    return (
        <span
            className={`inline-block rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold uppercase ${statusStyles[status] ?? 'bg-ink/10'}`}
        >
            {status.replace('_', ' ')}
        </span>
    );
}

/** The pill used across admin tables to show an active / inactive flag. */
export function ActiveBadge({
    active,
    labels,
}: {
    active: boolean;
    labels: [string, string];
}) {
    return (
        <span
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${
                active ? 'bg-sky/15 text-sky-dark' : 'bg-ink/10 text-ink-mute'
            }`}
        >
            {active ? labels[0] : labels[1]}
        </span>
    );
}
