import { Form, Link } from '@inertiajs/react';

import TextField from '../../components/TextField';
import AuthLayout from '../../layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout
            title="Create your account"
            subtitle="Customers book appointments. You can sign in with this email afterward."
            footer={
                <>
                    Already have an account?{' '}
                    <Link
                        href="/login"
                        className="font-medium text-[#1b1b18] underline decoration-[#1b1b18]/30 underline-offset-4"
                    >
                        Log in
                    </Link>
                </>
            }
        >
            <Form action="/register" method="post" className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
                        <TextField label="Name" name="name" autoComplete="name" error={errors.name} />
                        <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            error={errors.password}
                        />
                        <TextField
                            label="Confirm password"
                            name="password_confirmation"
                            type="password"
                            autoComplete="new-password"
                            error={errors.password_confirmation}
                        />

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b1b18]/90 disabled:opacity-60"
                        >
                            {processing ? 'Creating account…' : 'Create account'}
                        </button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
