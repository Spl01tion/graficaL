import { usePage } from '@inertiajs/react';
import { Mail, Phone } from 'lucide-react';

export default function TopStrip() {
    const { settings } = usePage().props;

    return (
        <div className="bg-gradient-to-r from-coral via-[#8B2FBF] to-sky text-xs text-white">
            <div className="container-x flex items-center justify-between gap-4 py-2">
                <a
                    href={`tel:${settings.phone}`}
                    className="hidden items-center gap-1.5 hover:underline sm:flex"
                >
                    <Phone size={13} /> {settings.phone}
                </a>
                <p className="flex-1 truncate text-center font-medium tracking-wide">
                    {settings.promo_text}
                </p>
                <a
                    href={`mailto:${settings.email}`}
                    className="hidden items-center gap-1.5 hover:underline sm:flex"
                >
                    <Mail size={13} /> {settings.email}
                </a>
            </div>
        </div>
    );
}
