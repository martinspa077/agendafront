import React from 'react';

const FollowUpForm = () => {
    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Agendar Seguimiento</h2>

            <form className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Tipo de Seguimiento</label>
                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                            <input type="radio" name="type" className="mr-3" />
                            <div>
                                <span className="block font-medium text-slate-900">Patología</span>
                                <span className="text-xs text-slate-500">Seguimiento de condición crónica</span>
                            </div>
                        </label>
                        <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                            <input type="radio" name="type" className="mr-3" />
                            <div>
                                <span className="block font-medium text-slate-900">Control en Salud</span>
                                <span className="text-xs text-slate-500">Control preventivo / Check-up</span>
                            </div>
                        </label>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Periodicidad</label>
                    <select className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
                        <option>Seleccionar periodicidad...</option>
                        <option>7 días</option>
                        <option>15 días</option>
                        <option>1 mes</option>
                        <option>3 meses</option>
                        <option>6 meses</option>
                        <option>1 año</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Observaciones</label>
                    <textarea
                        className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all h-32 resize-none"
                        placeholder="Ingrese notas clínicas relevantes para el seguimiento..."
                    ></textarea>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5">
                    Confirmar Agenda de Seguimiento
                </button>
            </form>
        </div>
    );
};

export default FollowUpForm;
