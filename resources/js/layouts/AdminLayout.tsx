import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function AdminLayout({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18]">
            <header className="flex items-center justify-between border-b border-[#1b1b18]/10 px-6 py-4 sm:px-10">
                <Link href="/admin/services" className="font-serif text-2xl tracking-tight">
                    BookIt
                </Link>
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="rounded-lg border border-[#1b1b18]/15 bg-white px-3 py-1.5 text-sm font-medium transition hover:bg-[#1b1b18] hover:text-white"
                >
                    Log out
                </Link>
            </header>

            <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12 sm:px-10">
                <h1 className="font-serif text-4xl tracking-tight">{title}</h1>
                {children}
            </main>
        </div>
    );
}