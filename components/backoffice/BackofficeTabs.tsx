'use client';

import React, { useState } from 'react';
import DepartmentManager from '@/components/backoffice/DepartmentManager';
import UnitManager from '@/components/backoffice/UnitManager';
import SpecialtyManager from '@/components/backoffice/SpecialtyManager';
import HolidayManager from '@/components/backoffice/HolidayManager';

interface BackofficeTabsProps {
    initialDepartamentos: any[];
    initialUnidades: any[];
    initialEspecialidades: any[];
    initialFeriados: any[];
}

export default function BackofficeTabs({
    initialDepartamentos,
    initialUnidades,
    initialEspecialidades,
    initialFeriados
}: BackofficeTabsProps) {
    const [activeTab, setActiveTab] = useState<'departamentos' | 'unidades' | 'especialidades' | 'feriados'>('departamentos');

    const tabs = [
        { id: 'departamentos', label: 'Departamentos', component: <DepartmentManager initialData={initialDepartamentos} /> },
        { id: 'unidades', label: 'Unidades Asistenciales', component: <UnitManager initialData={initialUnidades} departments={initialDepartamentos} /> },
        { id: 'especialidades', label: 'Especialidades', component: <SpecialtyManager initialData={initialEspecialidades} /> },
        { id: 'feriados', label: 'Feriados', component: <HolidayManager initialData={initialFeriados} /> },
    ];

    return (
        <div className="flex flex-col h-full">
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-fit mb-6">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all
                            ${activeTab === tab.id
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200'
                            }
                        `}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                {tabs.find(t => t.id === activeTab)?.component}
            </div>
        </div>
    );
}
