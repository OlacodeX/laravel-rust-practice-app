import { Form, Link } from '@inertiajs/react';

import TextField from '../../components/TextField';
import AuthLayout from '../../layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to book an appointment or manage the ones you already have."
            footer={
                <>
                    New here?{' '}
                    <Link
                        href="/register"
                        className="font-medium text-[#1b1b18] underline decoration-[#1b1b18]/30 underline-offset-4"
                    >
                        Create an account
                    </Link>
                </>
            }
        >
            <Form action="/login" method="post" className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
                        <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            error={errors.password}
                        />

                        <label className="flex items-center gap-2 text-sm text-[#706f6c]">
                            <input type="checkbox" name="remember" className="size-4 accent-[#1b1b18]" />
                            Remember me
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b1b18]/90 disabled:opacity-60"
                        >
                            {processing ? 'Signing in…' : 'Log in'}
                        </button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
