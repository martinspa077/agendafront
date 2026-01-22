'use server';

import { revalidatePath } from 'next/cache';
import { API_URL } from '@/lib/constants';

export async function createAgenda(data: any) {
    try {
        const res = await fetch(`${API_URL}/agenda`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            throw new Error('Failed to create agenda');
        }

        revalidatePath('/agendas');
        return { success: true };
    } catch (error) {
        console.error('Create Agenda Error:', error);
        return { success: false, error: 'Error al crear la agenda' };
    }
}

export async function updateAgenda(id: number, data: any) {
    try {
        const res = await fetch(`${API_URL}/agenda/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            throw new Error('Failed to update agenda');
        }

        revalidatePath('/agendas');
        return { success: true };
    } catch (error) {
        console.error('Update Agenda Error:', error);
        return { success: false, error: 'Error al actualizar la agenda' };
    }
}

export async function deleteAgenda(id: number) {
    try {
        const res = await fetch(`${API_URL}/agenda/${id}`, {
            method: 'DELETE'
        });

        if (!res.ok) {
            throw new Error('Failed to delete agenda');
        }

        revalidatePath('/agendas');
        return { success: true };
    } catch (error) {
        console.error('Delete Agenda Error:', error);
        return { success: false, error: 'Error al eliminar la agenda' };
    }
}

export async function bulkCreateAgendas(agendas: any[]) {
    try {
        // Run promises in parallel strictly; if backend supported bulk POST it would be better.
        // Assuming backend works with Promise.all concurrency.
        const promises = agendas.map(agenda =>
            fetch(`${API_URL}/agenda`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(agenda)
            })
        );

        await Promise.all(promises);

        revalidatePath('/agendas');
        return { success: true };
    } catch (error) {
        console.error('Bulk Create Error:', error);
        return { success: false, error: 'Error al generar agendas masivamente' };
    }
}
