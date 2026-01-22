'use client';

import React, { useEffect, useState } from 'react';
import CrudManager from './CrudManager';

export default function UnitManager({ initialData, departments = [] }: { initialData?: any[], departments?: any[] }) {
    // Departments are now passed as props, formatted or raw?
    // The page fetches raw data. We need to map it here if it's raw.
    // Assuming page will pass formatted options or raw data.
    // Let's assume raw data and map it here.
    const departmentOptions = departments.map((d: any) => ({ value: d.id, label: d.nombre }));

    return (
        <CrudManager
            title="Unidades Asistenciales"
            endpoint="unidad-asistencial"
            initialData={initialData}
            extraFields={[
                {
                    name: 'departamentoId',
                    label: 'Departamento',
                    type: 'select',
                    options: departmentOptions
                },
                {
                    name: 'activo',
                    label: 'Estado',
                    type: 'boolean',
                    defaultValue: true
                }
            ]}
            columns={[
                { header: 'ID', accessor: 'id', className: 'text-slate-400 text-xs w-16' },
                { header: 'Unidad', accessor: 'nombre', className: 'text-slate-700 font-medium' },
                { header: 'Departamento', accessor: 'departamento.nombre', className: 'text-slate-500 italic' },
                { header: 'Activo', accessor: 'activo', className: 'text-center w-24' }
            ]}
            filters={[
                { name: 'departamentoId', placeholder: 'Filtrar por Departamento', type: 'select', options: departmentOptions },
                { name: 'nombre', placeholder: 'Buscar por Nombre...', type: 'text' }
            ]}
        />
    );
}
