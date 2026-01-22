'use client';

import React, { useState, useEffect } from 'react';
import { bulkCreateAgendas } from '@/actions/agenda.actions';
import { useRouter } from 'next/navigation';

interface BulkCreateAgendaModalProps {
    isOpen: boolean;
    onClose: () => void;
    agendaMesId: number;
    year: number;
    month: number;
    holidays: number[];
    agendaDays: number[];
    licencias: { fechaInicio: string; fechaFin: string; tipo: string }[];
}

// Helper to check if a date is in a license range
const isDateInLicense = (date: Date, licencias: { fechaInicio: string; fechaFin: string; tipo: string }[]) => {
    // Normalize date to check
    const target = new Date(date);
    target.setHours(12, 0, 0, 0);

    return licencias.some(l => {
        const start = new Date(l.fechaInicio);
        const end = new Date(l.fechaFin);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        return target >= start && target <= end;
    });
};

export default function BulkCreateAgendaModal({
    isOpen,
    onClose,
    agendaMesId,
    year,
    month,
    holidays,
    agendaDays,
    licencias
}: BulkCreateAgendaModalProps) {
    const router = useRouter();
    const [selectedDayOfWeek, setSelectedDayOfWeek] = useState<number>(1); // 1=Lunes
    const [horaInicio, setHoraInicio] = useState("08:00");
    const [horaFin, setHoraFin] = useState("12:00");
    const [minConsulta, setMinConsulta] = useState(15);
    const [modo, setModo] = useState('Presencial');
    const [previewDates, setPreviewDates] = useState<Date[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        calculateDates();
    }, [isOpen, selectedDayOfWeek, year, month]);

    const calculateDates = () => {
        const dates: Date[] = [];
        const daysInMonth = new Date(year, month, 0).getDate();
        const holidaySet = new Set(holidays);
        const agendaSet = new Set(agendaDays);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let d = 1; d <= daysInMonth; d++) {
            const date = new Date(year, month - 1, d);

            // Adjust day index for comparison (JS: 0=Sun, 1=Mon...6=Sat)
            // We want UI: 1=Lun...7=Dom, or standard? 
            // Let's use UI standard: 0=Sun, 1=Mon...6=Sat. 
            // Input select: 0=Dom, 1=Lun, 2=Mar, 3=Mie, 4=Jue, 5=Vie, 6=Sab
            if (date.getDay() === selectedDayOfWeek) {
                // Filter conditions
                if (date < today) continue; // Past
                if (holidaySet.has(d)) continue; // Holiday
                if (isDateInLicense(date, licencias)) continue; // License
                if (agendaSet.has(d)) continue; // Already has agenda

                dates.push(date);
            }
        }
        setPreviewDates(dates);
    };

    const handleSave = async () => {
        if (previewDates.length === 0) return;
        setIsLoading(true);

        const agendas = previewDates.map(date => ({
            agendaMesId,
            fecha: date.toISOString(),
            horaInicio,
            horaFin,
            minConsulta,
            modo
        }));

        const res = await bulkCreateAgendas(agendas);

        setIsLoading(false);
        if (res.success) {
            onClose();
            // Optional: Show success toast
        } else {
            alert(res.error);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-700">Generación Masiva de Agendas</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Día de la semana</label>
                            <select
                                value={selectedDayOfWeek}
                                onChange={(e) => setSelectedDayOfWeek(Number(e.target.value))}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value={1}>Lunes</option>
                                <option value={2}>Martes</option>
                                <option value={3}>Miércoles</option>
                                <option value={4}>Jueves</option>
                                <option value={5}>Viernes</option>
                                <option value={6}>Sábado</option>
                                <option value={0}>Domingo</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Hora Inicio</label>
                            <input
                                type="time"
                                value={horaInicio}
                                onChange={(e) => setHoraInicio(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Hora Fin</label>
                            <input
                                type="time"
                                value={horaFin}
                                onChange={(e) => setHoraFin(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Duración (min)</label>
                            <select
                                value={minConsulta}
                                onChange={(e) => setMinConsulta(Number(e.target.value))}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value={10}>10 min</option>
                                <option value={15}>15 min</option>
                                <option value={20}>20 min</option>
                                <option value={30}>30 min</option>
                                <option value={60}>60 min</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Modo</label>
                            <select
                                value={modo}
                                onChange={(e) => setModo(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="Presencial">Presencial</option>
                                <option value="Telefonico">Telefónico</option>
                            </select>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <p className="text-sm text-blue-800 font-medium mb-2">
                            Resumen de generación:
                        </p>
                        <p className="text-xs text-blue-600 mb-2">
                            Se generarán <strong>{previewDates.length}</strong> agendas para los días:
                        </p>
                        <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                            {previewDates.length > 0 ? (
                                previewDates.map(d => (
                                    <span key={d.toISOString()} className="px-2 py-1 bg-white text-blue-600 text-xs font-mono rounded border border-blue-200">
                                        {d.getDate()}/{d.getMonth() + 1}
                                    </span>
                                ))
                            ) : (
                                <span className="text-xs text-slate-400 italic">No hay fechas disponibles (revise feriados o fechas pasadas)</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
                        disabled={isLoading}
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={previewDates.length === 0 || isLoading}
                        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                        {isLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
                        Generar Agendas
                    </button>
                </div>
            </div>
        </div>
    );
}
