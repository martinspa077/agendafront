'use client';

import React, { useState } from 'react';
import { searchPacientes } from '../actions/consulta.actions';

interface Patient {
    id: number;
    nombre: string;
    apellido: string;
    nroDocumento: string;
}

interface PatientSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (patientId: number) => void;
}

export default function PatientSelectionModal({ isOpen, onClose, onSelect }: PatientSelectionModalProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const res = await searchPacientes(query);
        setResults(res);
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center zs-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
                <h3 className="text-lg font-bold mb-4">Seleccionar Paciente</h3>

                <form onSubmit={handleSearch} className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Nombre o documento..."
                        className="flex-1 border p-2 rounded"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        disabled={loading}
                    >
                        {loading ? '...' : 'Buscar'}
                    </button>
                </form>

                <div className="max-h-60 overflow-y-auto border rounded divide-y">
                    {results.map(p => (
                        <div
                            key={p.id}
                            onClick={() => onSelect(p.id)}
                            className="p-3 hover:bg-slate-50 cursor-pointer flex justify-between items-center"
                        >
                            <div>
                                <p className="font-semibold">{p.apellido}, {p.nombre}</p>
                                <p className="text-xs text-slate-500">{p.nroDocumento}</p>
                            </div>
                            <span className="text-blue-500 text-sm">Seleccionar</span>
                        </div>
                    ))}
                    {results.length === 0 && !loading && (
                        <p className="p-4 text-center text-slate-400 text-sm">No se encontraron resultados</p>
                    )}
                </div>

                <div className="mt-4 flex justify-end">
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-700">Cancelar</button>
                </div>
            </div>
        </div>
    );
}
