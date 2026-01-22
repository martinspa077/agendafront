import React from 'react';

export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] text-center">
            <header>
                <h1 className="text-4xl font-bold text-slate-800">Bienvenido al SGC</h1>
                <p className="text-lg text-slate-500 mt-2">Sistema de Gestión de Consultas - ASSE</p>
            </header>
        </div>
    );
}
