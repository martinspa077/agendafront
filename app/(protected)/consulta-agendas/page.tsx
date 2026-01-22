import React from 'react';
import { cookies } from 'next/headers';
import AgendaSearchFilters from '@/components/AgendaSearchFilters';
import AgendaResultsTable from '@/components/AgendaResultsTable';
import { API_URL } from '@/lib/constants';

async function getProfessionals(unidadId: number) {
    // ...
    const res = await fetch(`${API_URL}/profesional?unidadId=${unidadId}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
}

async function getSpecialties() {
    const res = await fetch(`${API_URL}/especialidad`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
}

async function searchAgendas(filters: any) {
    const params = new URLSearchParams();
    if (filters.unidadId) params.append('unidadId', filters.unidadId.toString());
    if (filters.fechaDesde) params.append('fechaDesde', filters.fechaDesde);
    if (filters.fechaHasta) params.append('fechaHasta', filters.fechaHasta);
    if (filters.profesionalId) params.append('profesionalId', filters.profesionalId);
    if (filters.especialidadId) params.append('especialidadId', filters.especialidadId);

    const res = await fetch(`${API_URL}/agenda/search?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) {
        console.error('Failed to search agendas');
        return [];
    }
    return res.json();
}

export default async function ConsultaAgendasPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const sp = await searchParams;
    const cookieStore = await cookies();
    const unidadIdCookie = cookieStore.get('unidadId')?.value;
    const unidadId = unidadIdCookie ? parseInt(unidadIdCookie) : 1; // Default to 1 if no cookie? Or handle error

    // Fetch dropdown data
    const [professionals, specialties] = await Promise.all([
        getProfessionals(unidadId),
        getSpecialties(),
    ]);

    // Build filters object
    const filters = {
        unidadId,
        fechaDesde: typeof sp?.fechaDesde === 'string' ? sp.fechaDesde : undefined,
        fechaHasta: typeof sp?.fechaHasta === 'string' ? sp.fechaHasta : undefined,
        profesionalId: typeof sp?.profesionalId === 'string' ? sp.profesionalId : undefined,
        especialidadId: typeof sp?.especialidadId === 'string' ? sp.especialidadId : undefined,
    };

    // Fetch filtered agendas
    const agendas = await searchAgendas(filters);

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Consulta de Agendas</h1>
            <p className="text-slate-500 mb-8">Busque agendas por fecha, profesional o especialidad.</p>

            <AgendaSearchFilters
                professionals={professionals}
                specialties={specialties}
            />

            <AgendaResultsTable agendas={agendas} />
        </div>
    );
}
