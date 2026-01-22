'use client';

import React, { useState, useEffect } from 'react';
import { API_URL } from '@/lib/constants';

interface CrudItem {
    id: number;
    nombre: string;
    [key: string]: any;
}

interface Column {
    header: string;
    accessor: string | ((item: CrudItem) => React.ReactNode);
    className?: string;
}

interface Filter {
    name: string;
    placeholder: string;
    type: 'text' | 'select';
    options?: { value: any; label: string }[];
}

interface CrudManagerProps {
    title: string;
    endpoint: string;
    extraFields?: { name: string; label: string; type: string; defaultValue?: any; options?: { value: any; label: string }[] }[];
    columns?: Column[];
    filters?: Filter[];
    hideNameField?: boolean;
    initialData?: CrudItem[];
}

export default function CrudManager({ title, endpoint, extraFields = [], columns, filters = [], hideNameField = false, initialData = [] }: CrudManagerProps) {
    const [items, setItems] = useState<CrudItem[]>(initialData);
    const [filteredItems, setFilteredItems] = useState<CrudItem[]>(initialData);
    const [isLoading, setIsLoading] = useState(initialData.length === 0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<CrudItem | null>(null);

    // Form and Filter State
    const [formData, setFormData] = useState<any>({ nombre: '' });
    const [filterValues, setFilterValues] = useState<any>({});

    const didMountRef = React.useRef(false);

    const fetchItems = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${API_URL}/${endpoint}`);
            if (res.ok) {
                const data = await res.json();
                setItems(data);
                // Preserve filter if any? No, reset or re-apply?
                // For simplicity, we update items, and the effect below updates filteredItems
            }
        } catch (error) {
            console.error("Error fetching", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (initialData.length > 0 && !didMountRef.current) {
            didMountRef.current = true;
            setIsLoading(false);
            return;
        }
        fetchItems();
        didMountRef.current = true;
    }, [endpoint]);

    // Filtering Logic
    useEffect(() => {
        let res = items;
        Object.keys(filterValues).forEach(key => {
            const value = filterValues[key];
            if (value) {
                res = res.filter(item => {
                    const itemValue = item[key];
                    if (typeof itemValue === 'string') {
                        return itemValue.toLowerCase().includes(value.toLowerCase());
                    }
                    return itemValue == value;
                });
            }
        });
        setFilteredItems(res);
    }, [filterValues, items]);

    const handleEdit = (item: CrudItem) => {
        setEditingItem(item);
        setFormData({ ...item });
        setIsModalOpen(true);
    };

    const handleCreate = () => {
        setEditingItem(null);
        const initialData: any = { nombre: '' };
        extraFields.forEach(field => {
            if (field.defaultValue !== undefined) {
                initialData[field.name] = field.defaultValue;
            }
        });
        setFormData(initialData);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Está seguro de eliminar este elemento?')) return;
        try {
            await fetch(`${API_URL}/${endpoint}/${id}`, { method: 'DELETE' });
            fetchItems();
        } catch (error) {
            console.error(error);
            alert("Error al eliminar");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const url = editingItem
                ? `${API_URL}/${endpoint}/${editingItem.id}`
                : `${API_URL}/${endpoint}`;

            const method = editingItem ? 'PUT' : 'POST';

            // Convert number strings to numbers for extraFields
            const payload = { ...formData };
            extraFields.forEach(field => {
                if (field.type === 'number') {
                    payload[field.name] = Number(payload[field.name]);
                }
            });

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error("Failed to save");

            setIsModalOpen(false);
            setEditingItem(null);
            setFormData({ nombre: '' });
            fetchItems();
        } catch (error) {
            console.error(error);
            alert("Error al guardar");
        }
    };

    const renderCell = (item: CrudItem, col: Column) => {
        if (typeof col.accessor === 'function') {
            return col.accessor(item);
        }
        // Handle dot notation e.g. 'departamento.nombre'
        const keys = col.accessor.split('.');
        let val = item;
        for (const k of keys) {
            val = val?.[k];
        }
        if (typeof val === 'boolean') {
            return val ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-700">
                    SI
                </span>
            ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-red-100 text-red-700">
                    NO
                </span>
            );
        }
        if (typeof val === 'object' && val !== null) {
            // Avoid rendering objects directly to prevent crash
            return null;
        }
        return val as React.ReactNode;
    };

    // Default columns if none provided
    const displayColumns: Column[] = columns || [
        { header: 'ID', accessor: 'id', className: 'text-slate-400 text-xs w-16' },
        { header: 'Nombre', accessor: 'nombre', className: 'text-slate-700 font-medium' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
            <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-700">{title}</h3>
                    <button
                        onClick={handleCreate}
                        className="bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded hover:bg-blue-700 transition-colors"
                    >
                        + Nuevo
                    </button>
                </div>

                {filters.length > 0 && (
                    <div className="flex gap-4">
                        {filters.map(filter => (
                            <div key={filter.name} className="flex-1 max-w-xs">
                                {filter.type === 'select' ? (
                                    <select
                                        className="w-full text-sm border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                        value={filterValues[filter.name] || ''}
                                        onChange={e => setFilterValues({ ...filterValues, [filter.name]: e.target.value })}
                                    >
                                        <option value="">{filter.placeholder}</option>
                                        {filter.options?.map(opt => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type="text"
                                        placeholder={filter.placeholder}
                                        className="w-full text-sm border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={filterValues[filter.name] || ''}
                                        onChange={e => setFilterValues({ ...filterValues, [filter.name]: e.target.value })}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex-1 overflow-auto p-4">
                {isLoading ? (
                    <div className="text-center text-slate-400 py-8">Cargando...</div>
                ) : (
                    <table className="w-full text-left text-sm">
                        <thead className="text-slate-500 font-semibold border-b border-slate-100">
                            <tr>
                                {displayColumns.map((col, idx) => (
                                    <th key={idx} className={`pb-2 ${col.className || ''}`}>{col.header}</th>
                                ))}
                                <th className="pb-2 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredItems.map(item => (
                                <tr key={item.id} className="group hover:bg-slate-50">
                                    {displayColumns.map((col, idx) => (
                                        <td key={idx} className={`py-2 ${col.className || ''}`}>
                                            {renderCell(item, col)}
                                        </td>
                                    ))}
                                    <td className="py-2 text-right opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        <button onClick={() => handleEdit(item)} className="text-blue-500 hover:underline mr-3">Editar</button>
                                        <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:underline">Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                            {filteredItems.length === 0 && (
                                <tr>
                                    <td colSpan={displayColumns.length + 1} className="py-4 text-center text-slate-400 italic">No hay registros</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-sm overflow-hidden">
                        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-800">{editingItem ? 'Editar' : 'Crear'} {title}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">&times;</button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-4 space-y-4">
                            {!hideNameField && (
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nombre</label>
                                    <input
                                        type="text"
                                        className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={formData.nombre || ''}
                                        onChange={e => setFormData({ ...formData, nombre: e.target.value })}
                                        required
                                        autoFocus
                                    />
                                </div>
                            )}
                            {extraFields.map(field => (
                                <div key={field.name}>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{field.label}</label>
                                    {field.type === 'select' ? (
                                        <select
                                            className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={formData[field.name] || ''}
                                            onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                                            required
                                        >
                                            <option value="">Seleccionar...</option>
                                            {field.options?.map(opt => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    ) : field.type === 'boolean' ? (
                                        <div className="flex items-center h-10">
                                            <input
                                                type="checkbox"
                                                id={`field-${field.name}`}
                                                className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                                checked={!!formData[field.name]}
                                                onChange={e => setFormData({ ...formData, [field.name]: e.target.checked })}
                                            />
                                            <label htmlFor={`field-${field.name}`} className="ml-2 text-sm text-slate-700 select-none cursor-pointer">
                                                {formData[field.name] ? 'Activo' : 'Inactivo'}
                                            </label>
                                        </div>
                                    ) : (
                                        <input
                                            type={field.type}
                                            className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={
                                                field.type === 'date' && formData[field.name]
                                                    ? new Date(formData[field.name]).toISOString().split('T')[0]
                                                    : formData[field.name] || ''
                                            }
                                            onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                                            required
                                        />
                                    )}
                                </div>
                            ))}

                            <div className="flex gap-2 pt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded">Cancelar</button>
                                <button type="submit" className="flex-1 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
