import type { ReactNode } from 'react';

type FieldProps = {
    label: string;
    error?: string;
    children: ReactNode;
    className?: string;
};

/** A labelled form control with its validation message. */
export default function Field({
    label,
    error,
    children,
    className = '',
}: FieldProps) {
    return (
        <div className={className}>
            <label className="label">{label}</label>
            {children}
            {error && (
                <p className="mt-1 text-xs font-semibold text-coral">
                    {error}
                </p>
            )}
        </div>
    );
}
