'use client';

import React, { useState, useMemo } from 'react';
import { Departamento, UnidadAsistencial } from '@/types';
import { useRouter } from 'next/navigation';

interface LoginFormProps {
    departamentos: Departamento[];
}

const LoginForm: React.FC<LoginFormProps> = ({ departamentos }) => {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [selectedDeptId, setSelectedDeptId] = useState<number | 'default'>('default');
    const [selectedUnitId, setSelectedUnitId] = useState<number | 'default'>('default');

    const filteredUnits = useMemo(() => {
        if (selectedDeptId === 'default') return [];
        const dept = departamentos.find((d) => d.id === Number(selectedDeptId));
        return dept ? dept.unidades.filter(u => u.activo) : [];
    }, [selectedDeptId, departamentos]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate login for now
        if (username && password && selectedUnitId !== 'default') {
            console.log('Login:', { username, dept: selectedDeptId, unit: selectedUnitId });

            // Set cookies for server-side access
            document.cookie = `unidadId=${selectedUnitId}; path=/; max-age=86400; SameSite=Lax`;
            document.cookie = `departamentoId=${selectedDeptId}; path=/; max-age=86400; SameSite=Lax`;

            localStorage.setItem('unidadId', String(selectedUnitId));
            localStorage.setItem('departamentoId', String(selectedDeptId));
            router.push('/home');
        } else {
            alert('Por favor complete todos los campos');
        }
    };

    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-blue-600 p-8 text-center">
                <h2 className="text-3xl font-bold text-white tracking-wide">SGC</h2>
                <p className="text-blue-100 mt-2 text-sm uppercase tracking-wider font-medium">Acceso Profesional</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Usuario</label>
                    <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                        placeholder="Ingrese su usuario..."
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Contraseña</label>
                    <input
                        type="password"
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Departamento</label>
                        <select
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none appearance-none"
                            value={selectedDeptId}
                            onChange={(e) => {
                                setSelectedDeptId(Number(e.target.value));
                                setSelectedUnitId('default'); // Reset unit
                            }}
                        >
                            <option value="default" disabled>Seleccione departamento...</option>
                            {departamentos.map((dept) => (
                                <option key={dept.id} value={dept.id}>
                                    {dept.nombre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Unidad Asistencial</label>
                        <select
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                            value={selectedUnitId}
                            onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                            disabled={selectedDeptId === 'default' || filteredUnits.length === 0}
                        >
                            <option value="default" disabled>
                                {selectedDeptId === 'default' ? '← Seleccione departamento primero' : 'Seleccione unidad assistencial...'}
                            </option>
                            {filteredUnits.length > 0 ? (
                                filteredUnits.map((u) => (
                                    <option key={u.id} value={u.id}>
                                        {u.nombre}
                                    </option>
                                ))
                            ) : (
                                selectedDeptId !== 'default' && <option disabled>No hay unidades cargadas</option>
                            )}
                        </select>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 mt-4"
                >
                    Ingresar al Sistema
                </button>
            </form>

            <div className="bg-slate-50 p-4 text-center border-t border-slate-100">
                <p className="text-xs text-slate-400">ASSE - Sistema de Gestión de Consultas v1.0</p>
            </div>
        </div>
    );
};

export default LoginForm;
