import React from 'react';
import AgendaMatrix from '@/components/AgendaMatrix';
import { API_URL } from '@/lib/constants';

async function getAgendaSummary(unidadId: number) {
    try {
        console.log("Fetching agenda summary for unidadId:", unidadId);
        const res = await fetch(`${API_URL}/agenda/resumen?unidadId=${unidadId}`, { cache: 'no-store' }); // Disable cache for real-time status
        if (!res.ok) {
            console.error("Fetch failed", res.status, res.statusText);
            return [];
        }
        const data = await res.json();
        console.log("Agenda Summary Response:", JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error("Failed to fetch agenda summary:", error);
        return [];
    }
}

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function AgendasPage({ searchParams }: Props) {
    const sp = await searchParams;
    const unidadIdStr = typeof sp?.unidadId === 'string' ? sp.unidadId : undefined;
    const unidadId = unidadIdStr ? parseInt(unidadIdStr) : 1;

    const summaryData: any[] = await getAgendaSummary(unidadId);

    // Extract Options (from full data)
    const specialtiesMap = new Map();
    const professionalsMap = new Map();

    summaryData.forEach(item => {
        if (!specialtiesMap.has(item.especialidad.id)) {
            specialtiesMap.set(item.especialidad.id, item.especialidad.nombre);
        }
        if (!professionalsMap.has(item.profesional.id)) {
            professionalsMap.set(item.profesional.id, `${item.profesional.apellido}, ${item.profesional.nombre}`);
        }
    });

    const specialties = Array.from(specialtiesMap.entries()).map(([id, nombre]) => ({ id, nombre }));
    const professionals = Array.from(professionalsMap.entries())
        .map(([id, nombre]) => ({ id, nombre: nombre as string }))
        .sort((a, b) => a.nombre.localeCompare(b.nombre));

    // Filter Data
    const selectedSpecId = typeof sp?.specialtyId === 'string' ? sp.specialtyId : '';
    const selectedProfId = typeof sp?.professionalId === 'string' ? sp.professionalId : '';

    const filteredData = summaryData.filter(item => {
        const matchSpec = selectedSpecId ? item.especialidad.id === parseInt(selectedSpecId) : true;
        const matchProf = selectedProfId ? item.profesional.id === parseInt(selectedProfId) : true;
        return matchSpec && matchProf;
    });

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Generación de Agendas</h1>
            <p className="text-slate-500 mb-8">Agendas mensuales para los pr&oacute;ximos 4 meses.</p>

            <AgendaMatrix
                data={filteredData}
                specialties={specialties}
                professionals={professionals}
                selectedSpec={selectedSpecId}
                selectedProf={selectedProfId}
            />
        </div>
    );
}
