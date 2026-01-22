'use client';

import React from 'react';
import CrudManager from './CrudManager';

export default function DepartmentManager({ initialData }: { initialData?: any[] }) {
    return (
        <CrudManager
            title="Departamentos"
            endpoint="departamento"
            initialData={initialData}
        />
    );
}
