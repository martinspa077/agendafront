import React from 'react';

const StatsTable = () => {
    const data = [
        { specialty: 'Cardiología', requested: 150, attended: 120, waitTime: '15 días', pending: 30 },
        { specialty: 'Medicina General', requested: 500, attended: 480, waitTime: '2 días', pending: 20 },
        { specialty: 'Traumatología', requested: 80, attended: 60, waitTime: '25 días', pending: 20 },
        { specialty: 'Oftalmología', requested: 120, attended: 115, waitTime: '10 días', pending: 5 },
    ];

    return (
        <div className="overflow-hidden bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Reporte SINADI & Tiempos de Espera</h3>
                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Exportar CSV</button>
            </div>
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 text-slate-600 text-sm font-semibold uppercase tracking-wider">
                        <th className="p-4 border-b border-gray-100">Especialidad</th>
                        <th className="p-4 border-b border-gray-100 text-center">Citas Solicitadas</th>
                        <th className="p-4 border-b border-gray-100 text-center">Agendadas</th>
                        <th className="p-4 border-b border-gray-100 text-center">Tiempo Espera Prom.</th>
                        <th className="p-4 border-b border-gray-100 text-center">En Espera</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors border-b last:border-0 border-gray-50">
                            <td className="p-4 font-medium text-slate-700">{row.specialty}</td>
                            <td className="p-4 text-center text-slate-600">{row.requested}</td>
                            <td className="p-4 text-center text-slate-600">{row.attended}</td>
                            <td className="p-4 text-center">
                                <span className={`px-2 py-1 rounded text-xs font-semibold
                  ${parseInt(row.waitTime) > 20 ? 'bg-red-100 text-red-700' :
                                        parseInt(row.waitTime) > 10 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}
                `}>
                                    {row.waitTime}
                                </span>
                            </td>
                            <td className="p-4 text-center font-bold text-slate-700">{row.pending}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StatsTable;
