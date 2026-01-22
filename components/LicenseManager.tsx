'use client';

import React, { useState } from 'react';
import { createLicencia, updateLicencia, deleteLicencia } from '@/actions/licencia.actions';

interface Profesional {
    id: number;
    nombre: string;
    apellido: string;
}

interface Licencia {
    id: number;
    profesionalId: number;
    fechaInicio: string;
    fechaFin: string;
    tipo: string;
    motivo?: string;
    active: boolean;
    profesional?: Profesional;
}

interface LicenseManagerProps {
    initialLicencias: Licencia[];
    profesionales: Profesional[];
}

export default function LicenseManager({ initialLicencias, profesionales }: LicenseManagerProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        profesionalId: '',
        fechaInicio: '',
        fechaFin: '',
        tipo: 'Licencia Médica',
        motivo: ''
    });

    const resetForm = () => {
        setFormData({
            profesionalId: '',
            fechaInicio: '',
            fechaFin: '',
            tipo: 'Licencia Médica',
            motivo: ''
        });
        setEditingId(null);
    };

    const handleEdit = (licencia: Licencia) => {
        setEditingId(licencia.id);
        setFormData({
            profesionalId: licencia.profesionalId.toString(),
            fechaInicio: new Date(licencia.fechaInicio).toISOString().split('T')[0],
            fechaFin: new Date(licencia.fechaFin).toISOString().split('T')[0],
            tipo: licencia.tipo,
            motivo: licencia.motivo || ''
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Seguro que desea eliminar esta licencia?')) return;
        const res = await deleteLicencia(id);
        if (!res.success) alert(res.error);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const data = {
            profesionalId: Number(formData.profesionalId),
            fechaInicio: new Date(formData.fechaInicio).toISOString(),
            fechaFin: new Date(formData.fechaFin).toISOString(),
            tipo: formData.tipo,
            motivo: formData.motivo
        };

        let res;
        if (editingId) {
            res = await updateLicencia(editingId, data);
        } else {
            res = await createLicencia(data);
        }

        if (res.success) {
            setIsModalOpen(false);
            resetForm();
        } else {
            alert(res.error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Licencias Profesionales</h2>
                <button
                    onClick={() => { resetForm(); setIsModalOpen(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    + Nueva Licencia
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-3">Profesional</th>
                            <th className="px-6 py-3">Desde</th>
                            <th className="px-6 py-3">Hasta</th>
                            <th className="px-6 py-3">Tipo</th>
                            <th className="px-6 py-3">Motivo</th>
                            <th className="px-6 py-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {initialLicencias.map(licencia => (
                            <tr key={licencia.id} className="hover:bg-slate-50">
                                <td className="px-6 py-3 font-medium text-slate-900">
                                    {licencia.profesional ? `${licencia.profesional.apellido}, ${licencia.profesional.nombre}` : '-'}
                                </td>
                                <td className="px-6 py-3">{new Date(licencia.fechaInicio).toLocaleDateString()}</td>
                                <td className="px-6 py-3">{new Date(licencia.fechaFin).toLocaleDateString()}</td>
                                <td className="px-6 py-3">
                                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                                        {licencia.tipo}
                                    </span>
                                </td>
                                <td className="px-6 py-3 text-slate-500">{licencia.motivo}</td>
                                <td className="px-6 py-3 text-right space-x-2">
                                    <button onClick={() => handleEdit(licencia)} className="text-blue-600 hover:text-blue-800">Editar</button>
                                    <button onClick={() => handleDelete(licencia.id)} className="text-red-500 hover:text-red-700">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                        {initialLicencias.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                                    No hay licencias registradas.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">{editingId ? 'Editar Licencia' : 'Nueva Licencia'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Profesional</label>
                                <select
                                    required
                                    value={formData.profesionalId}
                                    onChange={e => setFormData({ ...formData, profesionalId: e.target.value })}
                                    className="w-full mt-1 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Seleccione...</option>
                                    {profesionales.map(p => (
                                        <option key={p.id} value={p.id}>{p.apellido}, {p.nombre}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700">Desde</label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.fechaInicio}
                                        onChange={e => setFormData({ ...formData, fechaInicio: e.target.value })}
                                        className="w-full mt-1 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700">Hasta</label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.fechaFin}
                                        onChange={e => setFormData({ ...formData, fechaFin: e.target.value })}
                                        className="w-full mt-1 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Tipo</label>
                                <select
                                    value={formData.tipo}
                                    onChange={e => setFormData({ ...formData, tipo: e.target.value })}
                                    className="w-full mt-1 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Licencia Médica">Licencia Médica</option>
                                    <option value="Vacaciones">Vacaciones</option>
                                    <option value="Estudio">Estudio</option>
                                    <option value="Personal">Personal</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Motivo (Opcional)</label>
                                <textarea
                                    value={formData.motivo}
                                    onChange={e => setFormData({ ...formData, motivo: e.target.value })}
                                    className="w-full mt-1 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    rows={2}
                                />
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
