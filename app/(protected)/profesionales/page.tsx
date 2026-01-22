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

                    {/* Agendas Activas */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500 overflow-hidden">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Agendas Activas</h3>
                        {result.agendas?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 border-b border-slate-200">
                                        <tr>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha</th>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Horario</th>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Modo</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {result.agendas.map((agenda: any) => (
                                            <tr key={agenda.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 capitalize">
                                                    {new Date(agenda.fecha).toLocaleDateString('es-ES', { weekday: 'short', day: '2-digit', month: 'short', timeZone: 'UTC' })}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                                    {agenda.horario}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${agenda.modo === 'Presencial' ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'}`}>
                                                        {agenda.modo}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-slate-400 italic">No hay agendas activas asociadas.</p>
                        )}
                    </div>

                    {/* Licencias */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500 overflow-hidden">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Licencias</h3>
                        {result.licencias?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 border-b border-slate-200">
                                        <tr>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo</th>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Desde</th>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Hasta</th>
                                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Detalle</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {result.licencias.map((licencia: any) => (
                                            <tr key={licencia.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                                    {licencia.tipo}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                                    {new Date(licencia.fechaInicio).toLocaleDateString('es-ES')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                                    {new Date(licencia.fechaFin).toLocaleDateString('es-ES')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 italic">
                                                    {licencia.motivo || '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-slate-400 italic">Sin licencias registradas</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
