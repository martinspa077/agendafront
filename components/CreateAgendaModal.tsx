'use client';

import React, { useState, useEffect } from 'react';

interface CreateAgendaModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => Promise<void>;
    initialDate: Date | null;
    initialData?: any; // For editing
}

export default function CreateAgendaModal({ isOpen, onClose, onSave, initialDate, initialData }: CreateAgendaModalProps) {
    const [startTime, setStartTime] = useState('08:00');
    const [endTime, setEndTime] = useState('12:00');
    const [duration, setDuration] = useState(15);
    const [mode, setMode] = useState<'Presencial' | 'Telefonico'>('Presencial');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Calculated fields
    const [stats, setStats] = useState({ total: 0, presencial: 0, telefonico: 0 });

    useEffect(() => {
        if (isOpen && initialData) {
            setStartTime(initialData.horaInicio || '08:00');
            setEndTime(initialData.horaFin || '12:00');
            setDuration(initialData.minConsulta || 15);
            setMode(initialData.modo as any || 'Presencial');
        } else if (isOpen) {
            // Reset to defaults if creating new
            setStartTime('08:00');
            setEndTime('12:00');
            setDuration(15);
            setMode('Presencial');
        }
    }, [isOpen, initialData]);

    useEffect(() => {
        const [startH, startM] = startTime.split(':').map(Number);
        const [endH, endM] = endTime.split(':').map(Number);

        const startTotal = startH * 60 + startM;
        const endTotal = endH * 60 + endM;
        const diff = endTotal - startTotal;

        if (diff > 0 && duration > 0) {
            const total = Math.floor(diff / duration);
            setStats({
                total,
                presencial: mode === 'Presencial' ? total : 0,
                telefonico: mode === 'Telefonico' ? total : 0
            });
        } else {
            setStats({ total: 0, presencial: 0, telefonico: 0 });
        }
    }, [startTime, endTime, duration, mode]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await onSave({
                fecha: initialDate,
                horaInicio: startTime,
                horaFin: endTime,
                minConsulta: duration,
                modo: mode
            });
            onClose();
        } catch (error) {
            console.error(error);
            alert('Error al crear agenda');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
                    <h3 className="font-bold text-lg">Nueva Agenda</h3>
                    <button onClick={onClose} className="text-white/80 hover:text-white">&times;</button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="bg-blue-50 p-3 rounded-lg text-blue-800 text-sm font-medium text-center">
                        Para el día: {initialDate?.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Inicio</label>
                            <input
                                type="time"
                                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={startTime}
                                onChange={e => setStartTime(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Fin</label>
                            <input
                                type="time"
                                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={endTime}
                                onChange={e => setEndTime(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Duración (min)</label>
                            <input
                                type="number"
                                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={duration}
                                onChange={e => setDuration(Number(e.target.value))}
                                min="5"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Modo</label>
                            <select
                                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={mode}
                                onChange={e => setMode(e.target.value as any)}
                            >
                                <option value="Presencial">Presencial</option>
                                <option value="Telefonico">Telefónico</option>
                            </select>
                        </div>
                    </div>

                    {/* Live Preview */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-2">Resumen Calculado</p>
                        <div className="flex justify-between items-center">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
                                <p className="text-xs text-slate-500">Cupos</p>
                            </div>
                            <div className="h-8 w-px bg-slate-200"></div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-blue-600">{stats.presencial}</p>
                                <p className="text-xs text-slate-500">Presencial</p>
                            </div>
                            <div className="h-8 w-px bg-slate-200"></div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-indigo-500">{stats.telefonico}</p>
                                <p className="text-xs text-slate-500">Telef.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting || stats.total <= 0}
                            className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {isSubmitting ? 'Guardando...' : (initialData ? 'Guardar Cambios' : 'Crear Agenda')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
