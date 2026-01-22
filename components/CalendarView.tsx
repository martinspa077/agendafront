import React from 'react';

type Slot = {
    time: string;
    available: boolean;
    type: 'general' | 'subspecialty' | 'blocked';
    label?: string;
};

const CalendarView = () => {
    // Mock data for availability
    const slots: Slot[] = [
        { time: '08:00', available: true, type: 'general' },
        { time: '08:30', available: true, type: 'subspecialty', label: 'Cardiología' },
        { time: '09:00', available: false, type: 'blocked' },
        { time: '09:30', available: true, type: 'general' },
        { time: '10:00', available: true, type: 'general' },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Disponibilidad Profesional</h2>
            <div className="grid grid-cols-5 gap-4">
                {slots.map((slot, index) => (
                    <div
                        key={index}
                        className={`
              flex flex-col items-center justify-center p-4 rounded-lg cursor-pointer transition-all duration-200
              ${slot.available
                                ? 'bg-blue-50 border border-blue-100 hover:bg-blue-100 hover:shadow-md'
                                : 'bg-gray-100 border border-gray-200 opacity-60 cursor-not-allowed'}
              ${slot.type === 'subspecialty' ? 'border-l-4 border-l-purple-500' : ''}
              ${slot.type === 'blocked' ? 'bg-red-50 border-red-100' : ''}
            `}
                    >
                        <span className="font-semibold text-slate-700">{slot.time}</span>
                        <span className={`text-xs mt-1 ${slot.available ? 'text-green-600' : 'text-red-500'}`}>
                            {slot.available ? 'Libre' : 'Ocupado'}
                        </span>
                        {slot.label && (
                            <span className="text-[10px] mt-1 bg-purple-200 text-purple-800 px-1 rounded">
                                {slot.label}
                            </span>
                        )}
                    </div>
                ))}
            </div>
            <div className="mt-6 flex gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-blue-50 border border-blue-100 rounded"></div> General
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-blue-50 border border-blue-100 border-l-4 border-l-purple-500 rounded"></div> Cupo Diferenciado
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-50 border-red-100 rounded"></div> Ocupado
                </div>
            </div>
        </div>
    );
};

export default CalendarView;
