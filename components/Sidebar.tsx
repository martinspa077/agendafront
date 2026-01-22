'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Stethoscope, Calendar, Palmtree, Search, Settings } from 'lucide-react';

const menuItems = [
    { name: 'Inicio', href: '/home', icon: Home },
    { name: 'Profesionales', href: '/profesionales', icon: Stethoscope },
    { name: 'Agendas', href: '/agendas', icon: Calendar },
    { name: 'Licencias', href: '/licencias', icon: Palmtree },
    { name: 'Consulta Agendas', href: '/consulta-agendas', icon: Search },
    { name: 'Configuración', href: '/backoffice', icon: Settings },
];

const Sidebar = () => {
    const pathname = usePathname();
    const [unidadId, setUnidadId] = React.useState<string | null>(null);

    React.useEffect(() => {
        const stored = localStorage.getItem('unidadId');
        if (stored) setUnidadId(stored);
    }, []);

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col shadow-xl">
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-2xl font-bold tracking-tight text-blue-400">SGC <span className="text-slate-400 text-sm font-normal">ASSE</span></h1>
                <p className="text-xs text-slate-500 mt-1">Gestión de Consultas</p>
            </div>

            <nav className="flex-1 py-6 space-y-2 px-3">
                {menuItems.map((item) => {
                    let href = item.href;
                    if (item.name === 'Agendas' && unidadId) {
                        href = `${item.href}?unidadId=${unidadId}`;
                    }

                    // Check active state ignoring query params for Agendas
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={href}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group
                ${isActive
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }
              `}
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform duration-200">
                                <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
                            </span>
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center space-x-3 bg-slate-800 p-3 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold text-white">
                        DR
                    </div>
                    <div>
                        <p className="text-sm font-medium">Dr. Usuario</p>
                        <p className="text-xs text-slate-400">Cardiología</p>
                    </div>
                </div>
                <Link
                    href="/login"
                    className="block mt-4 text-center text-xs text-red-400 hover:text-red-300 transition-colors"
                >
                    Cerrar Sesión
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;
