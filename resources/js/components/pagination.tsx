import { Link } from '@inertiajs/react';
import type { PaginationLink } from '@/types';

export default function Pagination({ links }: { links: PaginationLink[] }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <nav
            className="mt-10 flex flex-wrap justify-center gap-2"
            aria-label="Paginação"
        >
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        className={`grid h-10 min-w-[40px] place-items-center rounded-full px-3 text-sm font-semibold transition ${
                            link.active
                                ? 'bg-ink text-paper'
                                : 'border border-ink/15 hover:bg-ink/5'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={index}
                        className="grid h-10 min-w-[40px] place-items-center rounded-full px-3 text-sm text-ink-mute"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
