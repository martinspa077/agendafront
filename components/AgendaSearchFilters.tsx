'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface FilterOption {
    id: number;
    nombre: string;
}

interface Props {
    professionals: FilterOption[];
    specialties: FilterOption[];
}

export default function AgendaSearchFilters({ professionals, specialties }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Initial state from URL
    const fechaDesde = searchParams.get('fechaDesde') || '';
    const fechaHasta = searchParams.get('fechaHasta') || '';
    const profesionalId = searchParams.get('profesionalId') || '';
    const especialidadId = searchParams.get('especialidadId') || '';

    const handleFilterChange = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Filtros de Búsqueda</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Desde</label>
                    <input
                        type="date"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={fechaDesde}
                        onChange={(e) => handleFilterChange('fechaDesde', e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hasta</label>
                    <input
                        type="date"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={fechaHasta}
                        onChange={(e) => handleFilterChange('fechaHasta', e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Profesional</label>
                    <select
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={profesionalId}
                        onChange={(e) => handleFilterChange('profesionalId', e.target.value)}
                    >
                        <option value="">Todos</option>
                        {professionals.map(p => (
                            <option key={p.id} value={p.id}>{(p as any).apellido}, {(p as any).nombre}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Especialidad</label>
                    <select
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={especialidadId}
                        onChange={(e) => handleFilterChange('especialidadId', e.target.value)}
                    >
                        <option value="">Todas</option>
                        {specialties.map(s => (
                            <option key={s.id} value={s.id}>{s.nombre}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
