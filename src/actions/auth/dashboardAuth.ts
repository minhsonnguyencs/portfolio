'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function dashboardLogin(formData: FormData) {
    const password = formData.get('password') as string;

    if (!password || password !== process.env.DASHBOARD_PASSWORD) {
        redirect('/dashboard/login?error=invalid');
    }

    const token = process.env.DASHBOARD_SESSION_TOKEN;
    if (!token) redirect('/dashboard/login?error=misconfigured');

    const cookieStore = await cookies();
    cookieStore.set('dashboard_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
    });

    redirect('/dashboard');
}

export async function dashboardLogout() {
    const cookieStore = await cookies();
    cookieStore.delete('dashboard_session');
    redirect('/dashboard/login');
}
