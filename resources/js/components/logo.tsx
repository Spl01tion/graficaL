import { Link } from '@inertiajs/react';
import { home } from '@/routes';

export default function Logo({ light = false }: { light?: boolean }) {
    return (
        <Link
            href={home()}
            className="flex items-center gap-2.5"
            aria-label="Gráfica Lifei — início"
        >
            <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-ink font-display text-lg font-black text-paper">
                L
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-full bg-sky" />
            </span>
            <span
                className={`font-display text-lg leading-none font-black ${light ? 'text-paper' : 'text-ink'}`}
            >
                Gráfica<span className="text-coral">Lifei</span>
            </span>
        </Link>
    );
}
