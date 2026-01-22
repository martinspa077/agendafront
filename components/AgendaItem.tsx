'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CreateAgendaModal from './CreateAgendaModal';
import { updateAgenda, deleteAgenda } from '@/actions/agenda.actions';

interface Agenda {
    id: number;
    fecha: string;
    horario: string;
    totalNros: number;
    nroPresenciales: number;
    nroTelefonicos: number;
    modo: string;
    minConsulta?: number;
    horaInicio?: string;
    horaFin?: string;
}

interface AgendaItemProps {
    agenda: Agenda;
    agendaMesId: number;
}

export default function AgendaItem({ agenda, agendaMesId }: AgendaItemProps) {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAgenda, setEditingAgenda] = useState<Agenda | null>(null);

    const handleEdit = () => {
        let start = "08:00";
        let end = "12:00";
        if (agenda.horario && agenda.horario.includes(' - ')) {
            [start, end] = agenda.horario.split(' - ');
        }

        setEditingAgenda({
            ...agenda,
            horaInicio: start,
            horaFin: end,
            minConsulta: agenda.minConsulta || 15
        });
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        if (!confirm('¿Está seguro de eliminar esta agenda?')) return;

        const res = await deleteAgenda(agenda.id);
        if (!res.success) {
            alert(res.error);
        }
    };

    const handleSave = async (data: any) => {
        const res = await updateAgenda(agenda.id, {
            agendaMesId,
            ...data
        });

        if (res.success) {
            setIsModalOpen(false);
            setEditingAgenda(null);
        } else {
            alert(res.error);
        }
    };

    const dateObj = new Date(agenda.fecha);
    const dateStr = dateObj.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: '2-digit', timeZone: 'UTC' });

    return (
        <>
            <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-medium text-slate-800">{dateStr}</td>
                <td className="p-4 text-slate-600 font-mono text-xs bg-slate-50 rounded px-2 py-1 w-fit mx-4">{agenda.horario}</td>
                <td className="p-4 text-center font-bold text-slate-700">{agenda.totalNros}</td>
                <td className="p-4 text-center text-blue-600">{agenda.nroPresenciales}</td>
                <td className="p-4 text-center text-indigo-500">{agenda.nroTelefonicos}</td>
                <td className="p-4 text-center flex justify-center gap-2">
                    <button
                        onClick={handleEdit}
                        className="text-slate-400 hover:text-blue-600 p-1 transition-colors"
                        title="Editar"
                    >
                        ✏️
                    </button>
                    <button
                        onClick={handleDelete}
                        className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                        title="Eliminar"
                    >
                        ❌
                    </button>
                </td>
            </tr>

            <CreateAgendaModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingAgenda(null); }}
                onSave={handleSave}
                initialDate={new Date(agenda.fecha)}
                initialData={editingAgenda}
            />
        </>
    );
}
