import React from 'react';
import ProfesionalSearchForm from '@/components/ProfesionalSearchForm';
import SpecialtyManager from '@/components/SpecialtyManager';
import { API_URL } from '@/lib/constants';

interface ProfesionalDetalle {
    id: number;
    nombre: string;
    apellido: string;
    numeroDocumento: string;
    unidadId: number;
    // vinculoId removed
    especialidades: { id: number; nombre: string; vinculoId: number }[];
    horarios: any;
    licencias: any;
    agendas: any[];
}

interface Especialidad {
    id: number;
    nombre: string;
}

async function getProfesionalDetalle(documento: string, unidadId: string): Promise<ProfesionalDetalle | null> {
    try {
        // ... inside component
        const res = await fetch(`${API_URL}/profesional/detalle?documento=${documento}&unidadId=${unidadId}`, {
            cache: 'no-store'
        });
        if (!res.ok) return null;
        return res.json();
    } catch (e) {
        console.error("Fetch error:", e);
        return null;
    }
}

async function getAllSpecialties(): Promise<Especialidad[]> {
    try {
        const res = await fetch(`${API_URL}/especialidad`, { cache: 'no-store' });
        if (!res.ok) return [];
        return res.json();
    } catch (e) {
        console.error("Fetch specialties error:", e);
        return [];
    }
}

export default async function ProfesionalesPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined }
}) {
    const params = await searchParams;
    const documento = typeof params?.documento === 'string' ? params.documento : undefined;
    const unidadId = typeof params?.unidadId === 'string' ? params.unidadId : undefined;

    let result: ProfesionalDetalle | null = null;
    let allSpecialties: Especialidad[] = [];
    let error = '';

    if (documento && unidadId) {
        const [profDetail, specs] = await Promise.all([
            getProfesionalDetalle(documento, unidadId),
            getAllSpecialties()
        ]);

        result = profDetail;
        allSpecialties = specs;

        if (!result) {
            error = 'Profesional no encontrado o error en el servicio.';
        }
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-6">Consulta de Profesionales (SSR)</h1>

            <ProfesionalSearchForm />

            {error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 mb-6">
                    {error}
                </div>
            )}

            {result && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-6">
                        {/* Profile Card */}
                        <div className="bg-white rounded-xl shadow-lg border-l-4 border-blue-500 overflow-hidden">
                            <div className="p-6">
                                <h2 className="text-2xl font-bold text-slate-800">{result.nombre} {result.apellido}</h2>
                                <p className="text-slate-500 font-mono text-sm mt-1">Documento: {result.numeroDocumento}</p>
                            </div>
                        </div>

                        {/* Specialties Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="h-full">
                                <SpecialtyManager
                                    profesionalId={result.id}
                                    unidadId={result.unidadId}
                                    currentSpecialties={result.especialidades}
                                    allSpecialties={allSpecialties}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Horarios de Atención</h3>
                            <pre className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg overflow-x-auto">
                                {JSON.stringify(result.horarios, null, 2)}
                            </pre>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Agendas Activas</h3>
                                {result.agendas?.length > 0 ? (
                                    <ul className="space-y-2">
                                        {result.agendas.map((agenda: any) => (
                                            <li key={agenda.id} className="p-3 bg-green-50 text-green-700 rounded-md text-sm border border-green-100">
                                                Agenda #{agenda.id} - {agenda.tipo}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-slate-400 italic">No hay agendas activas asociadas.</p>
                                )}
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Licencias</h3>
                                <pre className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg overflow-x-auto">
                                    {JSON.stringify(result.licencias, null, 2) || 'Sin licencias registradas'}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
