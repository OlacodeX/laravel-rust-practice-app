import { Link } from '@inertiajs/react';

import AdminLayout from '../../layouts/AdminLayout';

type Service = {
    id: number;
    name: string;
    description: string;
    duration_minutes: number;
    price_cents: number;
    status: 'active' | 'archived';
};

export default function Index({ services }: { services: Service[] }) {
    return (
        <AdminLayout title="Services">
            <div className="flex justify-end">
                <Link
                    href="/admin/services/create"
                    className="rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white"
                >
                    New service
                </Link>
            </div>

            {services.length === 0 ? (
                <section className="rounded-2xl border border-dashed border-[#1b1b18]/15 bg-white px-6 py-10 text-center">
                    <h2 className="font-serif text-2xl">No services yet</h2>
                </section>
            ) : (
                <ul className="flex flex-col gap-4">
                    {services.map((service) => (
                        <li
                            key={service.id}
                            className="flex flex-col gap-4 rounded-2xl border border-[#1b1b18]/10 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <h2 className="font-serif text-2xl">{service.name}</h2>
                                <p className="mt-1 text-sm text-[#706f6c]">{service.description}</p>
                                <p className="mt-2 text-sm">
                                    {service.duration_minutes} min · ${(service.price_cents / 100).toFixed(2)} ·{' '}
                                    {service.status}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={`/admin/services/${service.id}/edit`}
                                    className="rounded-lg border border-[#1b1b18]/15 px-3 py-1.5 text-sm"
                                >
                                    Edit
                                </Link>
                                {service.status === 'active' && (
                                    <Link
                                        href={`/admin/services/${service.id}`}
                                        method="delete"
                                        as="button"
                                        className="rounded-lg border border-[#1b1b18]/15 px-3 py-1.5 text-sm"
                                    >
                                        Archive
                                    </Link>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AdminLayout>
    );
}