import React from 'react';
import CalendarDay from './CalendarDay';

interface AgendaCalendarProps {
    year: number;
    month: number; // 1-indexed (1=Jan)
    agendaDays: number[]; // Array of day numbers with existing agendas
    agendaMesId: number;
    holidays: number[];
    licencias?: { fechaInicio: string; fechaFin: string; tipo: string; motivo?: string }[];
}

// Helper to check if a day is in a date range
const isDayInLicense = (d: number, m: number, y: number, licencias: { fechaInicio: string; fechaFin: string; tipo: string; motivo?: string }[]) => {
    const target = new Date(y, m - 1, d);
    target.setHours(12, 0, 0, 0); // Avoid timezone edge cases

    return licencias.find(l => {
        const start = new Date(l.fechaInicio);
        const end = new Date(l.fechaFin);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        return target >= start && target <= end;
    });
};

export default function AgendaCalendar({ year, month, agendaDays, agendaMesId, holidays, licencias = [] }: AgendaCalendarProps) {
    // Calendar Calculations
    const daysInMonth = new Date(year, month, 0).getDate();
    const firstDayIndex = new Date(year, month - 1, 1).getDay(); // 0 = Sunday
    // Monday start adjustment (0=Mon, 6=Sun)
    // firstDayIndex: 0(Sun), 1(Mon)...
    // If Mon start: Mon(1)->0, Tue(2)->1... Sun(0)->6
    const startOffset = (firstDayIndex === 0 ? 6 : firstDayIndex - 1);

    const days = [];
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    const agendaSet = new Set(agendaDays);
    const holidaySet = new Set(holidays);
    const monthLabel = new Date(year, month - 1, 1).toLocaleString('es-ES', { month: 'long', year: 'numeric' }).toUpperCase();

    // Calculate today (normalized to start of day for comparison)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-200 text-center font-bold text-slate-700 uppercase">
                {monthLabel}
            </div>
            <div className="p-4">
                <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-400 mb-2">
                    <div>LUN</div><div>MAR</div><div>MIE</div><div>JUE</div><div>VIE</div><div>SAB</div><div>DOM</div>
                </div>
                <div className="grid grid-cols-7 gap-2">
                    {days.map((d, i) => {
                        if (d === null) return <div key={`empty-${i}`}></div>;
                        const hasAgenda = agendaSet.has(d);
                        const isHoliday = holidaySet.has(d);
                        const licencia = isDayInLicense(d, month, year, licencias);
                        const isLicencia = !!licencia;

                        const currentDate = new Date(year, month - 1, d);
                        const isPast = currentDate < today;

                        return (
                            <CalendarDay
                                key={d}
                                day={d}
                                month={month}
                                year={year}
                                hasAgenda={hasAgenda}
                                isHoliday={isHoliday}
                                isPast={isPast}
                                agendaMesId={agendaMesId}
                                isLicencia={isLicencia}
                                licenciaInfo={licencia ? `${licencia.tipo} ${licencia.motivo ? `(${licencia.motivo})` : ''}` : undefined}
                            />
                        );
                    })}
                </div>
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 space-y-2">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                    <span>Días con Agenda</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-100 border border-red-200 rounded-sm"></div>
                    <span>Feriado</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-100 border border-orange-200 rounded-sm"></div>
                    <span>Licencia</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-slate-100 border border-slate-200 rounded-sm"></div>
                    <span>Sin actividad (Click para agregar)</span>
                </div>
            </div>
        </div>
    );
}
