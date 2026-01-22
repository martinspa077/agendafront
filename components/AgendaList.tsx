import React from 'react';
import AgendaItem from './AgendaItem';

interface Agenda {
    id: number;
    fecha: string;
    horario: string;
    totalNros: number;
    nroPresenciales: number;
    nroTelefonicos: number;
    modo: string; // "Presencial", "Telefonico"
    minConsulta?: number; // Needed for edit
    horaInicio?: string;  // Derived or needed
    horaFin?: string;     // Derived or needed
}

interface AgendaListProps {
    agendas: Agenda[];
    agendaMesId: number;
}

export default function AgendaList({ agendas, agendaMesId }: AgendaListProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                        <th className="p-4 font-semibold">Fecha</th>
                        <th className="p-4 font-semibold">Horario</th>
                        <th className="p-4 font-semibold text-center">Cupos</th>
                        <th className="p-4 font-semibold text-center">Presencial</th>
                        <th className="p-4 font-semibold text-center">Telef.</th>
                        <th className="p-4 font-semibold text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {agendas.map((agenda) => (
                        <AgendaItem
                            key={agenda.id}
                            agenda={agenda}
                            agendaMesId={agendaMesId}
                        />
                    ))}
                    {agendas.length === 0 && (
                        <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-400 italic">No hay agendas creadas para este mes.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
