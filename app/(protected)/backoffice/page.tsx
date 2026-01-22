import React from 'react';
import BackofficeTabs from '@/components/backoffice/BackofficeTabs';
import { API_URL } from '@/lib/constants';

async function getData() {

    // Use map to handle potential failures gracefully or just Promise.all
    // For simplicity assuming API is up
    const [departamentos, unidades, especialidades, feriados] = await Promise.all([
        fetch(`${API_URL}/departamento`, { cache: 'no-store' }).then(res => res.json()),
        fetch(`${API_URL}/unidad-asistencial`, { cache: 'no-store' }).then(res => res.json()),
        fetch(`${API_URL}/especialidad`, { cache: 'no-store' }).then(res => res.json()),
        fetch(`${API_URL}/feriado`, { cache: 'no-store' }).then(res => res.json()),
    ]);

    return { departamentos, unidades, especialidades, feriados };
}

export default async function BackofficePage() {
    const data = await getData();

    return (
        <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-64px)] flex flex-col">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Configuración del Sistema</h1>
            <BackofficeTabs
                initialDepartamentos={data.departamentos}
                initialUnidades={data.unidades}
                initialEspecialidades={data.especialidades}
                initialFeriados={data.feriados}
            />
        </div>
    );
}
