// DashboardPage.tsx - Opción 2: Header Stats + Tabs Limpios
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AccessRequestForm from '../components/AccessRequestForm';
import ProjectsView from '../components/ProjectsView';
import {
    IconTicket,
    IconClock,
    IconCheck,
    IconMapPin,
    IconPlus,
    IconSearch,
    IconFilter,
    IconChevronRight,
    IconBriefcase,
    IconFileText,
    IconX,
    IconAlertCircle,
    IconTrendingUp
} from '@tabler/icons-react';

const DashboardPage: React.FC = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<string>('requests');

    // Mock data
    const mockRequests = [
        {
            id: 'ACC-2045',
            title: 'Acceso Servidor VPS - Wisensor',
            requester: 'Marcelo Garrido',
            area: 'I+D/Programador',
            status: 'Pendiente',
            color: 'amber',
            date: 'Hace 2h',
            ip: '10.30.7.229 → 10.10.7.41',
            ports: '1880, 22'
        },
        {
            id: 'ACC-2042',
            title: 'Cambio API Seguridad',
            requester: 'Ana Núñez',
            area: 'I+D/Desarrollador',
            status: 'Aprobado',
            color: 'green',
            date: 'Ayer',
            ip: '10.20.5.10 → 10.10.7.50',
            ports: '443, 8080'
        },
        {
            id: 'ACC-2038',
            title: 'Mantenimiento MongoDB',
            requester: 'Carlos Pérez',
            area: 'I+D/Líder Técnico',
            status: 'Completado',
            color: 'blue',
            date: '25 Ene',
            ip: '10.30.7.100 → 10.10.7.41',
            ports: '27017'
        },
    ];

    const getTabs = () => {
        switch (user?.role) {
            case 'developer':
                return [
                    { id: 'my-requests', label: 'Mis Solicitudes', icon: IconFileText },
                    { id: 'new-request', label: 'Nueva Solicitud', icon: IconPlus },
                    { id: 'projects', label: 'Proyectos', icon: IconBriefcase }
                ];
            case 'tech_lead':
                return [
                    { id: 'pending', label: 'Pendientes', icon: IconAlertCircle },
                    { id: 'history', label: 'Historial', icon: IconFileText },
                    { id: 'projects', label: 'Proyectos', icon: IconBriefcase }
                ];
            case 'admin':
                return [
                    { id: 'requests', label: 'Solicitudes', icon: IconTicket },
                    { id: 'new-request', label: 'Nueva', icon: IconPlus },
                    { id: 'projects', label: 'Proyectos', icon: IconBriefcase }
                ];
            default:
                return [];
        }
    };

    const tabs = getTabs();
    const openCount = user?.role === 'developer' ? 2 : user?.role === 'tech_lead' ? 5 : 12;
    const pendingCount = 3;
    const progressPercent = 85;

    return (
        <div className="h-full flex flex-col">
            {/* Stats Bar - Compacto en línea horizontal */}
            <div className="flex-shrink-0 flex items-center justify-between py-3 px-1 border-b border-slate-200 bg-white/50">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full">
                            <IconTicket size={14} />
                            <span className="text-sm font-bold">{openCount}</span>
                            <span className="text-xs text-blue-600">Abiertas</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full">
                            <IconClock size={14} />
                            <span className="text-sm font-bold">{pendingCount}</span>
                            <span className="text-xs text-amber-600">Pendientes</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full">
                            <IconTrendingUp size={14} />
                            <span className="text-sm font-bold">{progressPercent}%</span>
                            <span className="text-xs text-green-600">Q1 2026</span>
                        </div>
                    </div>
                </div>
                <div className="text-xs text-slate-500">
                    <span className="font-medium">{user?.name}</span> · {user?.area}
                </div>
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
                {/* Formulario Nueva Solicitud */}
                {activeTab === 'new-request' && (
                    <AccessRequestForm />
                )}

                {/* Lista de Solicitudes */}
                {(activeTab === 'requests' || activeTab === 'my-requests' || activeTab === 'pending' || activeTab === 'history') && (
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                        {/* Header de la lista */}
                        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="font-bold text-slate-900">
                                {activeTab === 'my-requests' && 'Mis Solicitudes de Acceso'}
                                {activeTab === 'pending' && 'Solicitudes Pendientes de Aprobación'}
                                {activeTab === 'history' && 'Historial de Solicitudes'}
                                {activeTab === 'requests' && 'Todas las Solicitudes'}
                            </h2>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <IconSearch size={16} className="absolute left-3 top-2.5 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Buscar..."
                                        className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm w-48 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    />
                                </div>
                                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg border border-slate-200">
                                    <IconFilter size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Lista de items */}
                        <div className="divide-y divide-slate-100">
                            {mockRequests
                                .filter(req => {
                                    if (activeTab === 'my-requests') return req.requester === user?.name;
                                    if (activeTab === 'pending') return req.status === 'Pendiente';
                                    if (activeTab === 'history') return req.status !== 'Pendiente';
                                    return true;
                                })
                                .map((request) => (
                                    <div key={request.id} className="p-5 hover:bg-slate-50/50 transition-colors group cursor-pointer">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className={`h-11 w-11 rounded-xl bg-${request.color}-50 text-${request.color}-600 flex items-center justify-center font-bold text-sm border border-${request.color}-100`}>
                                                    {request.id.split('-')[1]}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                        {request.title}
                                                    </h3>
                                                    <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
                                                        <span className="flex items-center gap-1">
                                                            <IconMapPin size={12} />
                                                            {request.ip}
                                                        </span>
                                                        <span>Puertos: {request.ports}</span>
                                                        <span className="flex items-center gap-1">
                                                            <IconClock size={12} />
                                                            {request.date}
                                                        </span>
                                                    </div>
                                                    <div className="text-xs text-slate-600 mt-1">
                                                        {request.requester} · {request.area}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold bg-${request.color}-50 text-${request.color}-700 border border-${request.color}-100`}>
                                                    {request.status}
                                                </span>
                                                {(user?.role === 'tech_lead' || user?.role === 'admin') && request.status === 'Pendiente' && (
                                                    <div className="flex gap-1">
                                                        <button className="p-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg" title="Aprobar">
                                                            <IconCheck size={16} />
                                                        </button>
                                                        <button className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg" title="Rechazar">
                                                            <IconX size={16} />
                                                        </button>
                                                    </div>
                                                )}
                                                <IconChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition-all" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>

                        {/* Footer */}
                        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 text-center">
                            <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                                Ver todas las solicitudes →
                            </button>
                        </div>
                    </div>
                )}

                {/* Proyectos */}
                {activeTab === 'projects' && (
                    <ProjectsView />
                )}
            </div>
        </div>
    );
};

export default DashboardPage;
