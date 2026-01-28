// OperationsPage.tsx - Opción 2: Header Stats + Tabs Limpios
import React, { useState } from 'react';
import {
    IconBolt,
    IconDotsVertical,
    IconRefresh,
    IconFileText,
    IconServer,
    IconActivity,
    IconAlertTriangle,
    IconCheck,
    IconCpu,
    IconDatabase
} from '@tabler/icons-react';

const OperationsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>('telemetry');

    const tabs = [
        { id: 'telemetry', label: 'Telemetría', icon: IconBolt },
        { id: 'services', label: 'Servicios', icon: IconServer },
        { id: 'logs', label: 'Logs', icon: IconFileText },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Stats Bar - Compacto en línea horizontal */}
            <div className="flex-shrink-0 flex items-center justify-between py-3 px-1 border-b border-slate-200 bg-white/50">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full">
                        <IconCheck size={14} />
                        <span className="text-sm font-bold">5</span>
                        <span className="text-xs text-green-600">Online</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-full">
                        <IconAlertTriangle size={14} />
                        <span className="text-sm font-bold">1</span>
                        <span className="text-xs text-red-600">Error</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full">
                        <IconBolt size={14} />
                        <span className="text-sm font-bold">12.4kW</span>
                        <span className="text-xs text-blue-600">Consumo</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full">
                        <IconActivity size={14} />
                        <span className="text-sm font-bold">98%</span>
                        <span className="text-xs text-emerald-600">UPS</span>
                    </div>
                </div>
                <span className="text-xs text-slate-500">Última actualización: hace 30s</span>
            </div>

            {/* Tabs Navigation - Prominente */}
            <div className="flex-shrink-0 bg-white border-b border-slate-200">
                <div className="flex">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-all border-b-2 ${isActive
                                        ? 'text-slate-900 border-slate-900 bg-slate-50/50'
                                        : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50/30'
                                    }`}
                            >
                                <Icon size={18} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Contenido Principal */}
            <div className="flex-1 overflow-y-auto p-4">
                {/* Tab: Telemetría */}
                {activeTab === 'telemetry' && (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                        {/* Consumo Total */}
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Consumo Total</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-2">12.4 <span className="text-lg font-medium text-slate-500">kW</span></h3>
                            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-green-600 bg-green-50 w-fit px-2 py-1 rounded">
                                <span>↓ 2.1% vs ayer</span>
                            </div>
                            <div className="mt-4 space-y-2 pt-4 border-t border-slate-100">
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>Voltaje (L1)</span>
                                    <span className="font-mono text-slate-900">220.1 V</span>
                                </div>
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>Amperaje</span>
                                    <span className="font-mono text-slate-900">56.3 A</span>
                                </div>
                            </div>
                        </div>

                        {/* Gráfico de Tendencia */}
                        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tendencia 24 Horas</p>
                            </div>
                            <div className="flex items-end justify-between h-32 gap-2">
                                <div className="w-full bg-blue-100 rounded-t h-[40%] hover:bg-blue-500 transition relative group cursor-pointer">
                                    <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded z-10">4kW</div>
                                </div>
                                <div className="w-full bg-blue-100 rounded-t h-[60%] hover:bg-blue-500 transition cursor-pointer"></div>
                                <div className="w-full bg-blue-100 rounded-t h-[55%] hover:bg-blue-500 transition cursor-pointer"></div>
                                <div className="w-full bg-blue-100 rounded-t h-[80%] hover:bg-blue-500 transition cursor-pointer"></div>
                                <div className="w-full bg-blue-500 rounded-t h-[90%] shadow-lg shadow-blue-200 relative">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">12kW (Actual)</div>
                                </div>
                                <div className="w-full bg-blue-100 rounded-t h-[70%] hover:bg-blue-500 transition cursor-pointer"></div>
                                <div className="w-full bg-blue-100 rounded-t h-[40%] hover:bg-blue-500 transition cursor-pointer"></div>
                            </div>
                            <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-mono">
                                <span>00:00</span>
                                <span>06:00</span>
                                <span>12:00</span>
                                <span>18:00</span>
                                <span>23:59</span>
                            </div>
                        </div>

                        {/* UPS */}
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <IconBolt size={80} className="text-green-500" />
                            </div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Banco UPS</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-2">98%</h3>
                            <p className="text-sm text-green-600 font-medium mt-1">Cargando...</p>
                            <div className="w-full bg-slate-100 rounded-full h-2 mt-4">
                                <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: '98%' }}></div>
                            </div>
                            <p className="text-xs text-slate-400 mt-3">Autonomía: <span className="text-slate-700 font-mono">4h 12m</span></p>
                        </div>
                    </div>
                )}

                {/* Tab: Servicios */}
                {activeTab === 'services' && (
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                        {/* Tabla de Servicios */}
                        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="font-bold text-slate-900">Estado de Servicios Web & API</h3>
                                <span className="text-xs text-slate-400">Actualizado cada 30s</span>
                            </div>
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                    <tr>
                                        <th className="px-5 py-3">Servicio</th>
                                        <th className="px-5 py-3">Env</th>
                                        <th className="px-5 py-3">Estado</th>
                                        <th className="px-5 py-3">Latencia</th>
                                        <th className="px-5 py-3 text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    <tr className="hover:bg-slate-50/50">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                                    <IconServer size={16} />
                                                </div>
                                                <span className="font-medium text-slate-900">Backend Logística</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-mono text-slate-500">PROD</td>
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>Online
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 font-mono text-xs text-slate-600">45ms</td>
                                        <td className="px-5 py-4 text-right">
                                            <button className="text-slate-400 hover:text-blue-600 transition">
                                                <IconDotsVertical size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50/50 bg-red-50/30">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center">
                                                    <IconCpu size={16} />
                                                </div>
                                                <span className="font-medium text-slate-900">Worker de Tickets</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-mono text-slate-500">PROD</td>
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">
                                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>Error 500
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 font-mono text-xs text-red-600">--</td>
                                        <td className="px-5 py-4 text-right">
                                            <button className="text-blue-600 hover:text-blue-800 text-xs font-medium flex items-center gap-1 ml-auto">
                                                <IconRefresh size={14} /> Reiniciar
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50/50">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
                                                    <IconDatabase size={16} />
                                                </div>
                                                <span className="font-medium text-slate-900">MongoDB Cluster</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-mono text-slate-500">PROD</td>
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>Online
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 font-mono text-xs text-slate-600">12ms</td>
                                        <td className="px-5 py-4 text-right">
                                            <button className="text-slate-400 hover:text-blue-600 transition">
                                                <IconDotsVertical size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        {/* Terminal de Emergencia */}
                        <div className="xl:col-span-1">
                            <div className="bg-slate-900 rounded-xl shadow-xl overflow-hidden text-slate-300 flex flex-col h-full border border-slate-700">
                                <div className="px-4 py-3 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <span className="text-xs font-mono text-slate-400">emergencia_restart.sh</span>
                                </div>
                                <div className="p-5 font-mono text-xs space-y-3 flex-1">
                                    <p className="text-slate-400"># Si el sistema de tickets cae:</p>
                                    <div className="pl-3 border-l-2 border-blue-500 space-y-1">
                                        <p className="text-blue-400">$ ssh admin@192.168.1.50</p>
                                        <p className="text-slate-500 text-[10px]"># Contraseña en LastPass</p>
                                        <p className="text-blue-400">$ cd /var/www/logistica</p>
                                        <p className="text-blue-400">$ docker-compose restart worker</p>
                                    </div>
                                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-300 mt-4">
                                        ⚠ <strong>Importante:</strong> Esperar 30s antes de verificar.
                                    </div>
                                </div>
                                <div className="p-3 bg-slate-800 border-t border-slate-700 text-center">
                                    <a href="#" className="text-white text-xs hover:underline flex items-center justify-center gap-2">
                                        <IconFileText size={14} />
                                        Ver Manual Completo
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab: Logs */}
                {activeTab === 'logs' && (
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-900">Logs del Sistema</h3>
                            <div className="flex items-center gap-2">
                                <select className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                                    <option>Todos los servicios</option>
                                    <option>Backend Logística</option>
                                    <option>Worker de Tickets</option>
                                </select>
                                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg border border-slate-200">
                                    <IconRefresh size={16} />
                                </button>
                            </div>
                        </div>
                        <div className="p-4 font-mono text-xs space-y-2 bg-slate-50 max-h-96 overflow-y-auto">
                            <div className="flex gap-3">
                                <span className="text-slate-400">14:15:32</span>
                                <span className="text-green-600">[INFO]</span>
                                <span className="text-slate-700">Backend Logística - Request processed in 45ms</span>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-slate-400">14:15:30</span>
                                <span className="text-red-600">[ERROR]</span>
                                <span className="text-slate-700">Worker de Tickets - Connection timeout to database</span>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-slate-400">14:15:28</span>
                                <span className="text-amber-600">[WARN]</span>
                                <span className="text-slate-700">MongoDB - High memory usage detected (85%)</span>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-slate-400">14:15:25</span>
                                <span className="text-green-600">[INFO]</span>
                                <span className="text-slate-700">Backend Logística - Health check passed</span>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-slate-400">14:15:20</span>
                                <span className="text-green-600">[INFO]</span>
                                <span className="text-slate-700">UPS Monitor - Battery level: 98%</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OperationsPage;
