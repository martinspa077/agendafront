'use client';

import React from 'react';
import CrudManager from './CrudManager';

export default function SpecialtyManager({ initialData }: { initialData?: any[] }) {
    return (
        <CrudManager
            title="Especialidades"
            endpoint="especialidad"
            initialData={initialData}
        />
    );
}
