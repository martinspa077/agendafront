
import React from 'react';
import Link from 'next/link';
import AgendaCalendar from '@/components/AgendaCalendar';
import AgendaList from '@/components/AgendaList';
import BulkCreateWrapper from '@/components/BulkCreateWrapper';
import { notFound } from 'next/navigation';
import { API_URL } from '@/lib/constants';

interface AgendaDetailData {
    id: number;
    mes: string;
    vinculo: {
        profesional: {
            nombre: string;
            apellido: string;
            licencias?: { fechaInicio: string; fechaFin: string; tipo: string; motivo?: string }[];
        };
        especialidad: { nombre: string };
    };
    agendas: {
        id: number;
        fecha: string;
        horario: string;
        totalNros: number;
        nroPresenciales: number;
        nroTelefonicos: number;
        modo: string; // "Presencial", "Telefonico"
    }[];
}

async function getAgendaDetail(vinculoId: string, month: string): Promise<AgendaDetailData | null> {
    // ...
    try {
        const res = await fetch(`${API_URL}/agenda/detalle?vinculoId=${vinculoId}&mes=${month}`, { cache: 'no-store' });
        if (!res.ok) return null;

        const text = await res.text();
        if (!text) return null; // Handle empty response

        try {
            return JSON.parse(text);
        } catch (e) {
            console.error("Failed to parse JSON:", text);
            return null;
        }
    } catch (error) {
        console.error("Failed to fetch detail:", error);
        return null;
    }
}

interface PageProps {
    params: { vinculoId: string };
    searchParams: Promise<{ month: string }>; // Typed as Promise for Next 15
}

export default async function AgendaDetailPage(props: PageProps) {
    const { vinculoId } = await props.params;
    const searchParams = await props.searchParams;
    const month = searchParams.month;

    if (!month) return notFound();

    const data = await getAgendaDetail(vinculoId, month);

    if (!data) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl text-red-500">Agenda no encontrada</h1>
                <Link href="/agendas" className="text-blue-500 hover:underline mt-4 block">Volver</Link>
            </div>
        );
    }

    const { profesional, especialidad } = data.vinculo;
    // DEBUG: Verify licenses are present
    console.log(`[AgendaDetail] Licenses for ${profesional.nombre} ${profesional.apellido}:`, profesional.licencias);
    const monthDate = new Date(month + '-05'); // Add day to avoid timezone shifts on parsing YYYY-MM
    const monthLabel = monthDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' }).toUpperCase();
    const [currYear, currMonth] = month.split('-').map(Number); // 2026, 1

    // Calendar Calculations
    const daysInMonth = new Date(currYear, currMonth, 0).getDate();
    const firstDayIndex = new Date(currYear, currMonth - 1, 1).getDay(); // 0 = Sunday
    // Adjust for Monday start (0=Mon, 6=Sun) -> standard JS is 0=Sun. 
    // If we want Mon start: (day + 6) % 7 ?
    // Let's stick to Sun start for simplicity or matches image? Image "lun mar mie...". Monday start.
    const startOffset = (firstDayIndex === 0 ? 6 : firstDayIndex - 1);

    const days = [];
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    // Map agenda dates
    const agendaDays = new Set(data.agendas.map(a => new Date(a.fecha).getUTCDate()));

    // Fetch and filter holidays
    const holidaysRes = await fetch(`${API_URL}/feriado`, { cache: 'no-store' });
    const allHolidays = holidaysRes.ok ? await holidaysRes.json() : [];

    // Filter holidays for this month/year. Feriados backend sends ISO string.
    const holidays = allHolidays
        .filter((h: any) => h.activo)
        .map((h: any) => new Date(h.fecha))
        .filter((hDate: Date) => hDate.getUTCFullYear() === currYear && (hDate.getUTCMonth() + 1) === currMonth)
        .map((hDate: Date) => hDate.getUTCDate());

    // Stats
    const totalSlots = data.agendas.reduce((sum, a) => sum + a.totalNros, 0);
    const presencialSlots = data.agendas.reduce((sum, a) => sum + a.nroPresenciales, 0);
    const telSlots = data.agendas.reduce((sum, a) => sum + a.nroTelefonicos, 0);

    // Avoid division by zero
    const presencialPct = totalSlots ? Math.round((presencialSlots / totalSlots) * 100) : 0;
    const telPct = totalSlots ? Math.round((telSlots / totalSlots) * 100) : 0;

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            {/* Header Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex justify-between items-start">
                <div className="space-y-1">
                    <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Especialidad</p>
                    <p className="text-2xl font-bold text-slate-800">{especialidad.nombre}</p>
                </div>
                <div className="space-y-1 text-right">
                    <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Profesional</p>
                    <p className="text-xl font-bold text-slate-800">{profesional.apellido}, {profesional.nombre}</p>
                </div>
                {/* Stats Box */}
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 min-w-[200px]">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-slate-600">Presencial</span>
                        <span className="text-sm font-bold text-blue-600">{presencialPct}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 mb-3">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${presencialPct}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-slate-600">Telefónico</span>
                        <span className="text-sm font-bold text-indigo-500">{telPct}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${telPct}%` }}></div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Calendar */}
                <div className="w-full lg:w-1/3 space-y-4">
                    <div className="flex justify-between items-center mb-2">
                        <Link
                            href="/agendas"
                            className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm"
                        >
                            ← Volver a Resumen
                        </Link>
                        <BulkCreateWrapper
                            agendaMesId={data.id}
                            year={currYear}
                            month={currMonth}
                            holidays={holidays}
                            agendaDays={Array.from(agendaDays)}
                            licencias={profesional.licencias}
                        />
                    </div>

                    <AgendaCalendar
                        year={currYear}
                        month={currMonth}
                        agendaDays={Array.from(agendaDays)}
                        agendaMesId={data.id}
                        holidays={holidays}
                        licencias={profesional.licencias}
                    />
                </div>

                {/* Right: Agenda List */}
                <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-800 mb-4 bg-white inline-block px-4 py-2 rounded-lg shadow-sm border border-slate-100">
                        Agendas del mes
                    </h2>

                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <AgendaList
                            agendas={data.agendas}
                            agendaMesId={data.id}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
