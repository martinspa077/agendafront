'use server';

import { revalidatePath } from 'next/cache';
import { API_URL } from '@/lib/constants';

export async function getConsultas(agendaId: number) {
    try {
        const res = await fetch(`${API_URL}/consulta/agenda/${agendaId}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch consultations');
        return await res.json();
    } catch (error) {
        console.error('getConsultas Error:', error);
        return [];
    }
}

export async function assignConsulta(id: number, pacienteId: number) {
    try {
        const res = await fetch(`${API_URL}/consulta/${id}/assign`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pacienteId })
        });

        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.message || 'Failed to assign');
        }

        revalidatePath('/agendas');
        return { success: true };
    } catch (error: any) {
        console.error('Assign Error:', error);
        return { success: false, error: error.message };
    }
}

export async function cancelConsulta(id: number) {
    try {
        const res = await fetch(`${API_URL}/consulta/${id}/cancel`, {
            method: 'PUT'
        });

        if (!res.ok) throw new Error('Failed to cancel');

        revalidatePath('/agendas');
        return { success: true };
    } catch (error: any) {
        console.error('Cancel Error:', error);
        return { success: false, error: error.message };
    }
}

export async function searchPacientes(query: string) {
    try {
        const res = await fetch(`${API_URL}/paciente/search?query=${encodeURIComponent(query)}`, { cache: 'no-store' });
        if (!res.ok) return [];
        return await res.json();
    } catch (error) {
        console.error('Search Pacientes Error:', error);
        return [];
    }
}
