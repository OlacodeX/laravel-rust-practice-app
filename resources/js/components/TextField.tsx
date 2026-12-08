export default function TextField({
    label,
    name,
    type = 'text',
    error,
    autoComplete,
    defaultValue,
}: {
    label: string;
    name: string;
    type?: string;
    error?: string;
    autoComplete?: string;
    defaultValue?: string;
}) {
    return (
        <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">{label}</span>
            <input
                type={type}
                name={name}
                autoComplete={autoComplete}
                defaultValue={defaultValue}
                className="rounded-lg border border-[#1b1b18]/15 bg-white px-3 py-2 text-[#1b1b18] outline-none transition focus:border-[#1b1b18] focus:ring-2 focus:ring-[#1b1b18]/10"
            />
            {error && <span className="text-[#F53003]">{error}</span>}
        </label>
    );
}
