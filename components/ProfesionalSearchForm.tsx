'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function ProfesionalSearchForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [documento, setDocumento] = useState(searchParams.get('documento') || '');
    const [unidadId, setUnidadId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Hydrate from params if available, or just keeping state
        // Load context from local storage
        const stored = localStorage.getItem('unidadId');
        if (stored) setUnidadId(stored);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!documento || !unidadId) {
            alert('Falta documento o unidad (re-login necesario).');
            return;
        }
        setLoading(true);
        // Navigate to the same page with query params to trigger Server Component refetch
        router.push(`/profesionales?documento=${documento}&unidadId=${unidadId}`);
        setLoading(false);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
            <form onSubmit={handleSubmit} className="flex gap-4 items-end">
                <div className="flex-1">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Número de Documento</label>
                    <input
                        type="text"
                        value={documento}
                        onChange={(e) => setDocumento(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Ej: 1234567"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !unidadId}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50"
                >
                    {loading ? 'Buscando...' : 'Buscar'}
                </button>
            </form>
            {!unidadId && (
                <p className="text-red-500 text-sm mt-2">⚠ No se detectó una unidad seleccionada. Por favor inicie sesión nuevamente.</p>
            )}
        </div>
    );
}
