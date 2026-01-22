'use client';

import React, { useState } from 'react';
import { API_URL } from '@/lib/constants';
import { useRouter } from 'next/navigation';

interface Especialidad {
    id: number;
    nombre: string;
}

interface SpecialtyManagerProps {
    profesionalId: number;
    unidadId: number;
    currentSpecialties: { id: number; nombre: string; vinculoId: number }[];
    allSpecialties: Especialidad[];
}

export default function SpecialtyManager({ profesionalId, unidadId, currentSpecialties, allSpecialties }: SpecialtyManagerProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [selectedSpecId, setSelectedSpecId] = useState<string>('');

    const handleAdd = async () => {
        if (!selectedSpecId) return;
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/profesional/especialidad/add`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    profesionalId,
                    unidadId,
                    especialidadId: parseInt(selectedSpecId)
                })
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message || 'Error al agregar especialidad');
            }

            setSelectedSpecId('');
            router.refresh();
        } catch (e: any) {
            alert(e.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (vinculoId: number) => {
        if (!confirm('¿Seguro que deseas eliminar esta especialidad?')) return;
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/profesional/vinculo/${vinculoId}`, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error('Error al eliminar especialidad');

            router.refresh();
        } catch (e: any) {
            alert(e.message);
        } finally {
            setLoading(false);
        }
    };

    // Filter available specialties to exclude ones already assigned
    const availableSpecs = allSpecialties.filter(
        as => !currentSpecialties.some(cs => cs.id === as.id)
    );

    return (
        <div className="bg-white rounded-xl shadow-lg border-l-4 border-blue-500 overflow-hidden">
            <div className="p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Especialidades</h3>

                {/* List */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {currentSpecialties.length > 0 ? (
                        currentSpecialties.map(esp => (
                            <span key={esp.vinculoId} className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                {esp.nombre}
                                <button
                                    onClick={() => handleRemove(esp.vinculoId)}
                                    disabled={loading}
                                    className="ml-2 text-blue-400 hover:text-blue-900 focus:outline-none"
                                    title="Eliminar"
                                >
                                    &times;
                                </button>
                            </span>
                        ))
                    ) : (
                        <p className="text-slate-400 text-sm italic">Sin especialidades asignadas.</p>
                    )}
                </div>

                {/* Add Form */}
                <div className="flex gap-2 items-center mt-4 pt-4 border-t border-slate-100">
                    <select
                        value={selectedSpecId}
                        onChange={(e) => setSelectedSpecId(e.target.value)}
                        className="flex-1 px-3 py-2 text-sm rounded-lg bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                        disabled={loading}
                    >
                        <option value="">Seleccionar especialidad...</option>
                        {availableSpecs.map(spec => (
                            <option key={spec.id} value={spec.id}>{spec.nombre}</option>
                        ))}
                    </select>
                    <button
                        onClick={handleAdd}
                        disabled={!selectedSpecId || loading}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {loading ? '...' : 'Agregar'}
                    </button>
                </div>
            </div>
        </div>
    );
}
