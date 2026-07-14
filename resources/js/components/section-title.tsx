import type { ReactNode } from 'react';

type SectionTitleProps = {
    eyebrow?: string;
    title: string;
    center?: boolean;
    children?: ReactNode;
};

export default function SectionTitle({
    eyebrow,
    title,
    center = false,
    children,
}: SectionTitleProps) {
    return (
        <div
            className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}
        >
            {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
            <h2 className="h-display text-3xl sm:text-4xl">{title}</h2>
            {children && <p className="mt-3 text-ink-mute">{children}</p>}
        </div>
    );
}
