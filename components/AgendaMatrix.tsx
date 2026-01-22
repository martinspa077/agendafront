'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface AgendaSummaryItem {
    profesional: {
        id: number;
        nombre: string;
        apellido: string;
        numeroDocumento: string;
    };
    especialidad: {
        id: number;
        nombre: string;
    };
    vinculoId: number;
    meses: {
        [key: string]: boolean;
    };
}

interface FilterOption {
    id: number;
    nombre: string;
}

interface AgendaMatrixProps {
    data: AgendaSummaryItem[];
    specialties: FilterOption[];
    professionals: FilterOption[];
    selectedSpec: string;
    selectedProf: string;
}

export default function AgendaMatrix({ data, specialties, professionals, selectedSpec, selectedProf }: AgendaMatrixProps) {
    const router = useRouter();

    // Generate month headers (next 4 months)
    const monthHeaders = useMemo(() => {
        const headers = [];
        const now = new Date();
        for (let i = 0; i < 4; i++) {
            const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const label = d.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
            headers.push({ key: `${yyyy}-${mm}`, label: label.charAt(0).toUpperCase() + label.slice(1) });
        }
        return headers;
    }, []);

    const handleFilterChange = (type: 'spec' | 'prof', value: string) => {
        const params = new URLSearchParams(window.location.search);
        if (value) {
            params.set(type === 'spec' ? 'specialtyId' : 'professionalId', value);
        } else {
            params.delete(type === 'spec' ? 'specialtyId' : 'professionalId');
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[200px]">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Especialidad</label>
                    <select
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={selectedSpec}
                        onChange={(e) => handleFilterChange('spec', e.target.value)}
                    >
                        <option value="">Todas</option>
                        {specialties.map(s => (
                            <option key={s.id} value={s.id}>{s.nombre}</option>
                        ))}
                    </select>
                </div>
                <div className="flex-1 min-w-[200px]">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Profesional</label>
                    <select
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={selectedProf}
                        onChange={(e) => handleFilterChange('prof', e.target.value)}
                    >
                        <option value="">Todos</option>
                        {professionals.map(p => (
                            <option key={p.id} value={p.id}>{p.nombre}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Matrix Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-sm text-slate-600 font-semibold">
                                <th className="p-4">Profesional</th>
                                <th className="p-4">Documento</th>
                                <th className="p-4">Especialidad</th>
                                {monthHeaders.map(m => (
                                    <th key={m.key} className="p-4 text-center">{m.label}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <tr key={item.vinculoId} className="hover:bg-slate-50 text-sm">
                                        <td className="p-4 font-medium text-slate-800">
                                            {item.profesional.apellido}, {item.profesional.nombre}
                                        </td>
                                        <td className="p-4 text-slate-600">
                                            {item.profesional.numeroDocumento}
                                        </td>
                                        <td className="p-4 text-slate-600">
                                            {item.especialidad.nombre}
                                        </td>
                                        {monthHeaders.map(m => (
                                            <td key={m.key} className="p-4 text-center">
                                                <Link href={`/agendas/${item.vinculoId}?month=${m.key}`} className="block w-full h-full">
                                                    {item.meses[m.key] ? (
                                                        <span className="inline-block w-3 h-3 bg-green-500 rounded-full" title="Agenda Activa"></span>
                                                    ) : (
                                                        <span className="inline-block w-3 h-3 bg-slate-200 rounded-full" title="Sin Agenda"></span>
                                                    )}
                                                </Link>
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3 + monthHeaders.length} className="p-8 text-center text-slate-400 italic">
                                        No se encontraron resultados.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
