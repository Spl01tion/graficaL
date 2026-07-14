/** Print-calibration strip — the brand's visual signature, as seen on press sheets. */
export default function CmykBar({ className = '' }: { className?: string }) {
    const cells = [
        '#00B3E6',
        '#E6007E',
        '#FFCC00',
        '#141416',
        '#00B3E6',
        '#E6007E',
        '#FFCC00',
        '#141416',
    ];

    return (
        <div className={`flex h-2 w-full ${className}`} aria-hidden="true">
            {cells.map((color, index) => (
                <div
                    key={index}
                    className="flex-1"
                    style={{ background: color }}
                />
            ))}
        </div>
    );
}
