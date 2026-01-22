import React from 'react';
import LoginForm from '@/components/LoginForm';
import { Departamento } from '@/types';
import { API_URL } from '@/lib/constants';

async function getDepartments(): Promise<Departamento[]> {
    // SSR Fetch - this runs on the server
    // Ensure the backend URL is accessible from the container or host
    console.log(API_URL);
    const res = await fetch(`${API_URL}/health/departamentos-unidades`, {
        cache: 'no-store', // Always fetch fresh data
    });

    if (!res.ok) {
        console.error('Failed to fetch departments', res.statusText);
        return [];
    }

    return res.json();
}

export default async function LoginPage() {
    const departamentos = await getDepartments();

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 bg-[url('/grid.svg')]">
            <LoginForm departamentos={departamentos} />
        </div>
    );
}
