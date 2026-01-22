'use client';

import React from 'react';
import CrudManager from './CrudManager';

export default function HolidayManager({ initialData }: { initialData?: any[] }) {
    return (
        <CrudManager
            title="Días Feriados"
            endpoint="feriado"
            hideNameField={true}
            initialData={initialData}
            extraFields={[
                {
                    name: 'fecha',
                    label: 'Fecha',
                    type: 'date'
                },
                {
                    name: 'descripcion',
                    label: 'Descripción',
                    type: 'text'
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
                {
                    header: 'Fecha',
                    accessor: (item: any) => {
                        if (!item.fecha) return '';
                        // Create date from string but treat it as UTC to avoid timezone shifts
                        const d = new Date(item.fecha);
                        const day = d.getUTCDate().toString().padStart(2, '0');
                        const month = (d.getUTCMonth() + 1).toString().padStart(2, '0');
                        const year = d.getUTCFullYear();
                        return `${day}/${month}/${year}`;
                    },
                    className: 'text-slate-700 font-medium'
                },
                { header: 'Descripción', accessor: 'descripcion', className: 'text-slate-600' },
                { header: 'Activo', accessor: 'activo', className: 'text-center w-24' }
            ]}
            filters={[
                { name: 'descripcion', placeholder: 'Buscar por descripción...', type: 'text' }
            ]}
        />
    );
}
