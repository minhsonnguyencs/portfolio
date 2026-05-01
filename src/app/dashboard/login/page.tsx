import React from 'react';
import Image from 'next/image';
import { Lock, AlertCircle } from 'lucide-react';
import { dashboardLogin } from '@/actions/auth/dashboardAuth';

const errorMessages: Record<string, string> = {
    invalid: 'Invalid password. Please try again.',
    misconfigured: 'Server configuration error. Contact the admin.',
};

export default function DashboardLogin({
    searchParams,
}: {
    searchParams: { error?: string };
}) {
    const errorMsg = searchParams.error ? (errorMessages[searchParams.error] ?? 'An error occurred.') : null;

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-100 dark:bg-neutral-950 px-4">
            <div className="w-full max-w-sm p-8 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800">

                <div className="flex flex-col items-center gap-3 mb-8">
                    <Image src="/images/icon.png" alt="logo" width={56} height={56} className="rounded-2xl" />
                    <div className="text-center">
                        <h1 className="text-xl font-bold text-black dark:text-white">Dashboard</h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Enter your password to continue</p>
                    </div>
                </div>

                <form action={dashboardLogin} className="flex flex-col gap-4">
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            required
                            autoComplete="current-password"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-sm text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] transition"
                        />
                    </div>

                    {errorMsg && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {errorMsg}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-blue-700 text-white font-semibold text-sm transition-all duration-200"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
