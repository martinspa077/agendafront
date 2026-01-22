'use client';

import React, { useState } from 'react';
import ConsultationsTable from './ConsultationsTable';

interface AgendaResult {
    id: number;
    fecha: string;
    horario: string;
    modo: string;
    totalNros: number;
    nroPresenciales: number;
    nroTelefonicos: number;
    agendaMes: {
        vinculo: {
            profesional: { nombre: string; apellido: string; numeroDocumento: string };
            especialidad: { nombre: string };
            unidad: { nombre: string };
        };
    };
    _count?: {
        consultas: number;
    };
}

interface Props {
    agendas: AgendaResult[];
}

export default function AgendaResultsTable({ agendas }: Props) {
    const [expandedAgendaId, setExpandedAgendaId] = useState<number | null>(null);

    const toggleExpand = (id: number) => {
        if (expandedAgendaId === id) {
            setExpandedAgendaId(null);
        } else {
            setExpandedAgendaId(id);
        }
    };

    if (agendas.length === 0) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
                <p className="text-slate-500 italic">No se encontraron agendas con los filtros seleccionados.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Horario</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Profesional</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Documento</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Especialidad</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Cupos</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Modo</th>
                            <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {agendas.map((agenda) => {
                            const date = new Date(agenda.fecha);
                            const formattedDate = date.toLocaleDateString('es-ES', { weekday: 'short', day: '2-digit', month: 'short', timeZone: 'UTC' });
                            const prof = agenda.agendaMes.vinculo.profesional;
                            const isExpanded = expandedAgendaId === agenda.id;

                            return (
                                <React.Fragment key={agenda.id}>
                                    <tr className={`hover:bg-slate-50 transition-colors ${isExpanded ? 'bg-slate-50' : ''}`}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 capitalize">
                                            {formattedDate}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                            {agenda.horario}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800 font-medium">
                                            {prof.apellido}, {prof.nombre}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                            {prof.numeroDocumento}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                            {agenda.agendaMes.vinculo.especialidad.nombre}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                Libres: {agenda._count?.consultas ?? 0}
                                            </span>
                                            <span className="text-xs text-slate-400 ml-1">/ {agenda.totalNros}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${agenda.modo === 'Presencial' ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'
                                                }`}>
                                                {agenda.modo}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                            <button
                                                onClick={() => toggleExpand(agenda.id)}
                                                className="text-blue-600 hover:text-blue-800 font-medium text-xs border border-blue-200 px-3 py-1 rounded hover:bg-blue-50 transition-colors"
                                            >
                                                {isExpanded ? 'Ocultar' : 'Consultas'}
                                            </button>
                                        </td>
                                    </tr>
                                    {isExpanded && (
                                        <tr>
                                            <td colSpan={8} className="p-0 border-b border-slate-100">
                                                <div className="bg-slate-50 p-4 border-t border-slate-200 shadow-inner">
                                                    <ConsultationsTable agendaId={agenda.id} />
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
