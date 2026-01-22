'use client';

import React, { useState } from 'react';
import BulkCreateAgendaModal from './BulkCreateAgendaModal';

interface BulkCreateWrapperProps {
    agendaMesId: number;
    year: number;
    month: number;
    holidays: number[];
    agendaDays: number[];
    licencias?: { fechaInicio: string; fechaFin: string; tipo: string }[];
}

export default function BulkCreateWrapper({ agendaMesId, year, month, holidays, agendaDays, licencias = [] }: BulkCreateWrapperProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors border border-indigo-200"
            >
                <span className="text-lg">📅</span>
                Generación Masiva
            </button>

            <BulkCreateAgendaModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                agendaMesId={agendaMesId}
                year={year}
                month={month}
                holidays={holidays}
                agendaDays={agendaDays}
                licencias={licencias}
            />
        </>
    );
}
