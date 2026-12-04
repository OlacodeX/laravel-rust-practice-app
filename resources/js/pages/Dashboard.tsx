import { Link } from '@inertiajs/react';

export default function Dashboard({ name }: { name: string }) {
    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18]">
            <header className="flex items-center justify-between border-b border-[#1b1b18]/10 px-6 py-4 sm:px-10">
                <span className="font-serif text-2xl tracking-tight">BookIt</span>
                <div className="flex items-center gap-4">
                    <span className="hidden text-sm text-[#706f6c] sm:inline">{name}</span>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="rounded-lg border border-[#1b1b18]/15 bg-white px-3 py-1.5 text-sm font-medium transition hover:bg-[#1b1b18] hover:text-white"
                    >
                        Log out
                    </Link>
                </div>
            </header>

            <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12 sm:px-10">
                <div>
                    <p className="text-sm font-medium tracking-wide text-[#706f6c] uppercase">Dashboard</p>
                    <h1 className="mt-2 font-serif text-4xl tracking-tight">Hello, {name}</h1>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-[#706f6c]">
                        This is your home after you sign in. Appointments will be listed here once services can be
                        booked.
                    </p>
                </div>

                <section className="rounded-2xl border border-dashed border-[#1b1b18]/15 bg-white px-6 py-10 text-center">
                    <h2 className="font-serif text-2xl">No appointments yet</h2>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#706f6c]">
                        When a shop adds services and opening hours, open slots will show up from this page.
                    </p>
                </section>
            </main>
        </div>
    );
}
