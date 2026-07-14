import { router, usePage } from '@inertiajs/react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

type Flash = {
    success: string | null;
    error: string | null;
};

type Toast = {
    message: string;
    succeeded: boolean;
};

function toastFrom(flash: Flash | undefined): Toast | null {
    const message = flash?.success || flash?.error;

    if (!message) {
        return null;
    }

    return { message, succeeded: Boolean(flash?.success) };
}

export default function Flash() {
    const { flash } = usePage().props;
    const [toast, setToast] = useState<Toast | null>(() => toastFrom(flash));

    // Each visit carries at most one flash message; a fresh object is built every
    // time so that two identical messages in a row still re-trigger the toast.
    useEffect(
        () =>
            router.on('success', (event) => {
                setToast(
                    toastFrom(
                        event.detail.page.props.flash as Flash | undefined,
                    ),
                );
            }),
        [],
    );

    useEffect(() => {
        if (!toast) {
            return;
        }

        const timer = setTimeout(() => setToast(null), 3500);

        return () => clearTimeout(timer);
    }, [toast]);

    if (!toast) {
        return null;
    }

    return (
        <div
            role="status"
            className={`fixed bottom-6 left-1/2 z-70 flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-xl ${
                toast.succeeded ? 'bg-ink' : 'bg-coral'
            }`}
        >
            {toast.succeeded ? (
                <CheckCircle2 size={17} className="text-sand" />
            ) : (
                <XCircle size={17} />
            )}{' '}
            {toast.message}
        </div>
    );
}
