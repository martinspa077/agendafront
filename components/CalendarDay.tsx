'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CreateAgendaModal from './CreateAgendaModal';
import { createAgenda } from '@/actions/agenda.actions';

interface CalendarDayProps {
    day: number;
    month: number;
    year: number;
    hasAgenda: boolean;
    isHoliday?: boolean;
    isPast?: boolean;
    agendaMesId: number;
    isLicencia?: boolean;
    licenciaInfo?: string;
}

export default function CalendarDay({ day, month, year, hasAgenda, isHoliday, isPast, agendaMesId, isLicencia, licenciaInfo }: CalendarDayProps) {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleDayClick = () => {
        if (isHoliday || isPast || isLicencia) return;
        setIsModalOpen(true);
    };

    const handleSaveAgenda = async (data: any) => {
        const res = await createAgenda({
            agendaMesId,
            fecha: data.fecha.toISOString(),
            horaInicio: data.horaInicio,
            horaFin: data.horaFin,
            minConsulta: data.minConsulta,
            modo: data.modo
        });

        if (res.success) {
            setIsModalOpen(false);
        } else {
            alert(res.error);
        }
    };

    const date = new Date(year, month - 1, day);

    // Determines the visual state of the day
    const getButtonStyle = () => {
        if (isLicencia) return 'bg-orange-100 text-orange-600 cursor-not-allowed border border-orange-200';
        if (isHoliday) return 'bg-red-50 text-red-400 cursor-not-allowed';
        if (isPast) return 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-60';
        if (hasAgenda) return 'bg-green-500 text-white shadow-md scale-105 hover:bg-green-600';
        return 'bg-slate-50 text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:shadow-inner';
    };

    const getTitle = () => {
        if (isPast) return "Fecha pasada";
        if (isLicencia) return `Licencia: ${licenciaInfo}`;
        if (isHoliday) return "Feriado";
        return "Click para crear agenda";
    };

    return (
        <>
            <button
                onClick={handleDayClick}
                disabled={isHoliday || isPast || isLicencia}
                className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all ${getButtonStyle()}`}
                title={getTitle()}
            >
                {day}
            </button>

            <CreateAgendaModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveAgenda}
                initialDate={date}
            />
        </>
    );
}
