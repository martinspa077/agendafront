'use server';

import { revalidatePath } from 'next/cache';
import { API_URL } from '@/lib/constants';

export async function createLicencia(data: any) {
    try {
        const res = await fetch(`${API_URL}/licencia`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            throw new Error('Failed to create licencia');
        }

        revalidatePath('/licencias');
        return { success: true };
    } catch (error) {
        console.error('Create Licencia Error:', error);
        return { success: false, error: 'Error al crear la licencia' };
    }
}

export async function updateLicencia(id: number, data: any) {
    try {
        const res = await fetch(`${API_URL}/licencia/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            throw new Error('Failed to update licencia');
        }

        revalidatePath('/licencias');
        return { success: true };
    } catch (error) {
        console.error('Update Licencia Error:', error);
        return { success: false, error: 'Error al actualizar la licencia' };
    }
}

export async function deleteLicencia(id: number) {
    try {
        const res = await fetch(`${API_URL}/licencia/${id}`, {
            method: 'DELETE'
        });

        if (!res.ok) {
            throw new Error('Failed to delete licencia');
        }

        revalidatePath('/licencias');
        return { success: true };
    } catch (error) {
        console.error('Delete Licencia Error:', error);
        return { success: false, error: 'Error al eliminar la licencia' };
    }
}
