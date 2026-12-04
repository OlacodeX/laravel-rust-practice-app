import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function AuthLayout({
    title,
    subtitle,
    children,
    footer,
}: {
    title: string;
    subtitle: string;
    children: ReactNode;
    footer: ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-[#FDFDFC] text-[#1b1b18]">
            <header className="px-6 py-6 sm:px-10">
                <Link href="/" className="font-serif text-2xl tracking-tight">
                    BookIt
                </Link>
            </header>

            <main className="flex flex-1 items-center justify-center px-6 pb-16">
                <div className="w-full max-w-md">
                    <h1 className="font-serif text-4xl tracking-tight">{title}</h1>
                    <p className="mt-2 text-sm leading-6 text-[#706f6c]">{subtitle}</p>
                    <div className="mt-8 rounded-2xl border border-[#1b1b18]/10 bg-white p-6 shadow-sm">{children}</div>
                    <div className="mt-6 text-sm text-[#706f6c]">{footer}</div>
                </div>
            </main>
        </div>
    );
}
