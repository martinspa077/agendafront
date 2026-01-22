
import React from 'react';
import { cookies } from 'next/headers';
import LicenseManager from '@/components/LicenseManager';
import { API_URL } from '@/lib/constants';

async function getLicencias() {
    const res = await fetch(`${API_URL}/licencia`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
}

async function getProfesionales(unidadId?: number) {
    // Assuming endpoint exists or minimal fetch for dropdown
    // If not, we might need to add one or reuse existing
    try {
        const url = unidadId
            ? `${API_URL}/profesional?unidadId=${unidadId}`
            : `${API_URL}/profesional`;

        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return [];
        return res.json();
    } catch (e) {
        return [];
    }
}

export default async function LicenciasPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const cookieStore = await cookies();
    const unidadIdCookie = cookieStore.get('unidadId')?.value;
    const unidadId = unidadIdCookie ? parseInt(unidadIdCookie) : 1;

    const licencias = await getLicencias();
    const profesionales = await getProfesionales(unidadId);

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Gestión de Licencias</h1>
            <LicenseManager initialLicencias={licencias} profesionales={profesionales} />
        </div>
    );
}
