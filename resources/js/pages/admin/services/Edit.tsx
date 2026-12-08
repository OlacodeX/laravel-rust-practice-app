import { Form } from '@inertiajs/react';

import TextField from '../../../components/TextField';
import AdminLayout from '../../../layouts/AdminLayout';

type Service = {
    id: number;
    name: string;
    description: string;
    duration_minutes: number;
    price_cents: number;
};

export default function Edit({ service }: { service: Service }) {
    return (
        <AdminLayout title="Edit service">
            <Form action={`/admin/services/${service.id}`} method="put" className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
                        <TextField label="Name" name="name" defaultValue={service.name} error={errors.name} />
                        <label className="flex flex-col gap-1.5 text-sm">
                            <span className="font-medium">Description</span>
                            <textarea
                                name="description"
                                rows={4}
                                defaultValue={service.description}
                                className="rounded-lg border border-[#1b1b18]/15 bg-white px-3 py-2 outline-none"
                            />
                            {errors.description && <span className="text-[#F53003]">{errors.description}</span>}
                        </label>
                        <TextField
                            label="Duration (minutes)"
                            name="duration_minutes"
                            type="number"
                            defaultValue={String(service.duration_minutes)}
                            error={errors.duration_minutes}
                        />
                        <TextField
                            label="Price (cents)"
                            name="price_cents"
                            type="number"
                            defaultValue={String(service.price_cents)}
                            error={errors.price_cents}
                        />
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
                        >
                            {processing ? 'Saving…' : 'Save changes'}
                        </button>
                    </>
                )}
            </Form>
        </AdminLayout>
    );
}