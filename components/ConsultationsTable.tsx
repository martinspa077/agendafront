'use client';

import React, { useEffect, useState } from 'react';
import { getConsultas, assignConsulta, cancelConsulta } from '../actions/consulta.actions';
import PatientSelectionModal from './PatientSelectionModal';

interface Consulta {
    id: number;
    fechaHora: string;
    estado: string;
    paciente?: {
        nombre: string;
        apellido: string;
        nroDocumento: string;
    };
    tipo: string;
}

export default function ConsultationsTable({ agendaId }: { agendaId: number }) {
    const [consultas, setConsultas] = useState<Consulta[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedConsultaId, setSelectedConsultaId] = useState<number | null>(null);

    const loadData = async () => {
        setLoading(true);
        const data = await getConsultas(agendaId);
        setConsultas(data);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, [agendaId]);

    const handleAssign = async (patientId: number) => {
        if (!selectedConsultaId) return;
        const res = await assignConsulta(selectedConsultaId, patientId);
        if (res.success) {
            setSelectedConsultaId(null);
            loadData();
        } else {
            alert(res.error);
        }
    };

    const handleCancel = async (id: number) => {
        if (!confirm('¿Cancelar esta consulta? El paciente será removido.')) return;
        const res = await cancelConsulta(id);
        if (res.success) {
            loadData();
        } else {
            alert(res.error);
        }
    };

    if (loading) return <div className="p-4 text-center text-sm text-slate-500">Cargando consultas...</div>;

    return (
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-2">
            <h4 className="font-semibold text-sm mb-3 text-slate-700">Detalle de Consultas</h4>
            <div className="overflow-x-auto">
                <table className="w-full text-sm bg-white rounded border border-slate-200">
                    <thead className="bg-slate-100 text-slate-600">
                        <tr>
                            <th className="p-2 text-left">Hora</th>
                            <th className="p-2 text-left">Estado</th>
                            <th className="p-2 text-left">Paciente</th>
                            <th className="p-2 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {consultas.map(c => {
                            const timeStr = new Date(c.fechaHora).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
                            return (
                                <tr key={c.id}>
                                    <td className="p-2 font-mono text-slate-600">{timeStr}</td>
                                    <td className="p-2">
                                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${c.estado === 'Libre' ? 'bg-green-100 text-green-700' :
                                                c.estado === 'Ocupada' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'
                                            }`}>
                                            {c.estado}
                                        </span>
                                    </td>
                                    <td className="p-2 text-slate-800">
                                        {c.paciente ? (
                                            <div>
                                                <p className="font-medium">{c.paciente.apellido}, {c.paciente.nombre}</p>
                                                <p className="text-xs text-slate-400">{c.paciente.nroDocumento}</p>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400 italic">-</span>
                                        )}
                                    </td>
                                    <td className="p-2 text-center">
                                        {c.estado === 'Libre' && (
                                            <button
                                                onClick={() => setSelectedConsultaId(c.id)}
                                                className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded hover:bg-blue-100 font-medium"
                                            >
                                                Agendar
                                            </button>
                                        )}
                                        {c.estado === 'Ocupada' && (
                                            <button
                                                onClick={() => handleCancel(c.id)}
                                                className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded hover:bg-red-100 font-medium"
                                            >
                                                Cancelar
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <PatientSelectionModal
                isOpen={!!selectedConsultaId}
                onClose={() => setSelectedConsultaId(null)}
                onSelect={handleAssign}
            />
        </div>
    );
}
