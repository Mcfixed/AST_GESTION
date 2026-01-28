// ProjectsView.tsx - Gantt Chart + Daily Tasks
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
    IconCheck,
    IconPlus,
    IconCalendar,
    IconList,
    IconLayoutKanban,
    IconTrash,
    IconEdit,
    IconChevronLeft,
    IconChevronRight,
    IconClock,
    IconUser
} from '@tabler/icons-react';

interface DailyTask {
    id: string;
    text: string;
    completed: boolean;
    hours: number;
}

const ProjectsView: React.FC = () => {
    const { user } = useAuth();
    const [projectView, setProjectView] = useState<'gantt' | 'daily'>('gantt');
    const [ganttPeriod, setGanttPeriod] = useState<'week' | 'month'>('week');
    const [dailyTasks, setDailyTasks] = useState<DailyTask[]>([
        { id: '1', text: 'Revisar PR de Dashboard Logística', completed: true, hours: 1.5 },
        { id: '2', text: 'Implementar endpoint de autenticación', completed: false, hours: 3 },
        { id: '3', text: 'Reunión con equipo de QA', completed: false, hours: 1 },
    ]);
    const [newTaskText, setNewTaskText] = useState('');

    const isLeader = user?.role === 'tech_lead' || user?.role === 'admin';

    // Weeks for monthly view
    const monthWeeks = [
        { label: 'Sem 1', dates: 'Ene 6-12' },
        { label: 'Sem 2', dates: 'Ene 13-19' },
        { label: 'Sem 3', dates: 'Ene 20-26' },
        { label: 'Sem 4', dates: 'Ene 27-Feb 2' },
    ];

    // Days for weekly view
    const weekDays = ['Lun 27', 'Mar 28', 'Mié 29', 'Jue 30', 'Vie 31'];

    // Team members with tasks
    const teamData = [
        {
            name: 'Juan Pérez',
            role: 'Frontend Lead',
            avatar: 'JP',
            color: 'blue',
            weeklyTasks: [
                { name: 'Dashboard Logística', startDay: 0, days: 3, status: 'progress', progress: 70 },
                { name: 'Code Review', startDay: 4, days: 1, status: 'pending', progress: 0 },
            ],
            monthlyTasks: [
                { name: 'Dashboard Logística', startWeek: 0, weeks: 3, status: 'progress', progress: 70 },
                { name: 'Refactor Components', startWeek: 3, weeks: 1, status: 'pending', progress: 0 },
            ]
        },
        {
            name: 'Ana Núñez',
            role: 'Backend Dev',
            avatar: 'AN',
            color: 'purple',
            weeklyTasks: [
                { name: 'API Sensores', startDay: 0, days: 4, status: 'progress', progress: 40 },
            ],
            monthlyTasks: [
                { name: 'API Sensores IoT', startWeek: 0, weeks: 2, status: 'progress', progress: 40 },
                { name: 'Integración MongoDB', startWeek: 2, weeks: 2, status: 'pending', progress: 0 },
            ]
        },
        {
            name: 'Carlos Mendez',
            role: 'DevOps',
            avatar: 'CM',
            color: 'green',
            weeklyTasks: [
                { name: 'Migración Cloud', startDay: 1, days: 4, status: 'progress', progress: 25 },
            ],
            monthlyTasks: [
                { name: 'CI/CD Pipeline', startWeek: 0, weeks: 1, status: 'done', progress: 100 },
                { name: 'Migración Cloud', startWeek: 1, weeks: 3, status: 'progress', progress: 25 },
            ]
        },
        {
            name: 'María López',
            role: 'QA Engineer',
            avatar: 'ML',
            color: 'pink',
            weeklyTasks: [
                { name: 'Tests E2E', startDay: 2, days: 3, status: 'pending', progress: 0 },
            ],
            monthlyTasks: [
                { name: 'Tests E2E Dashboard', startWeek: 2, weeks: 1, status: 'pending', progress: 0 },
                { name: 'Tests API', startWeek: 3, weeks: 1, status: 'pending', progress: 0 },
            ]
        },
    ];

    const addDailyTask = () => {
        if (newTaskText.trim()) {
            setDailyTasks([...dailyTasks, {
                id: Date.now().toString(),
                text: newTaskText,
                completed: false,
                hours: 0
            }]);
            setNewTaskText('');
        }
    };

    const toggleTask = (id: string) => {
        setDailyTasks(dailyTasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const removeTask = (id: string) => {
        setDailyTasks(dailyTasks.filter(t => t.id !== id));
    };

    const totalHours = dailyTasks.reduce((acc, t) => acc + t.hours, 0);
    const completedTasks = dailyTasks.filter(t => t.completed).length;

    return (
        <div className="space-y-4">
            {/* Sub-navigation */}
            <div className="flex items-center justify-between">
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => setProjectView('gantt')}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${projectView === 'gantt' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <IconLayoutKanban size={16} />
                        Cronograma {isLeader ? '(Asignación)' : ''}
                    </button>
                    <button
                        onClick={() => setProjectView('daily')}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${projectView === 'daily' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <IconList size={16} />
                        Mis Tareas Diarias
                    </button>
                </div>

                {projectView === 'gantt' && (
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-blue-500"></span> En progreso</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-green-500"></span> Completado</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-400"></span> Pendiente</span>
                        </div>
                        <div className="flex bg-slate-100 p-0.5 rounded-lg">
                            <button
                                onClick={() => setGanttPeriod('week')}
                                className={`px-3 py-1 text-xs font-bold rounded ${ganttPeriod === 'week' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500'}`}
                            >
                                Semana
                            </button>
                            <button
                                onClick={() => setGanttPeriod('month')}
                                className={`px-3 py-1 text-xs font-bold rounded ${ganttPeriod === 'month' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500'}`}
                            >
                                Mes
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* GANTT VIEW */}
            {projectView === 'gantt' && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                        <div className="flex items-center gap-3">
                            <button className="p-1 hover:bg-slate-200 rounded transition-colors">
                                <IconChevronLeft size={18} className="text-slate-500" />
                            </button>
                            <h2 className="font-bold text-slate-900">
                                {ganttPeriod === 'week' ? 'Semana del 27 Ene - 31 Ene 2026' : 'Enero 2026'}
                            </h2>
                            <button className="p-1 hover:bg-slate-200 rounded transition-colors">
                                <IconChevronRight size={18} className="text-slate-500" />
                            </button>
                        </div>
                        {isLeader && (
                            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800">
                                <IconPlus size={14} />
                                Asignar Tarea
                            </button>
                        )}
                    </div>

                    {/* Gantt Chart */}
                    <div className="overflow-x-auto">
                        <div className={`${ganttPeriod === 'week' ? 'min-w-[800px]' : 'min-w-[700px]'}`}>
                            {/* Timeline Header */}
                            <div className="grid grid-cols-[200px_1fr] border-b border-slate-100">
                                <div className="px-4 py-2 bg-slate-50 border-r border-slate-100">
                                    <span className="text-xs font-bold text-slate-500 uppercase">Equipo</span>
                                </div>
                                <div className={`grid ${ganttPeriod === 'week' ? 'grid-cols-5' : 'grid-cols-4'} bg-slate-50`}>
                                    {ganttPeriod === 'week'
                                        ? weekDays.map((day, i) => (
                                            <div key={i} className={`px-2 py-2 text-center border-r border-slate-100 last:border-r-0 ${i === 0 ? 'bg-blue-50' : ''}`}>
                                                <span className={`text-xs font-bold ${i === 0 ? 'text-blue-600' : 'text-slate-600'}`}>{day}</span>
                                                {i === 0 && <span className="block text-[10px] text-blue-500">Hoy</span>}
                                            </div>
                                        ))
                                        : monthWeeks.map((week, i) => (
                                            <div key={i} className="px-2 py-2 text-center border-r border-slate-100 last:border-r-0">
                                                <span className="text-xs font-bold text-slate-600">{week.label}</span>
                                                <span className="block text-[10px] text-slate-400">{week.dates}</span>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>

                            {/* Team rows */}
                            {teamData.map((member, idx) => {
                                const tasks = ganttPeriod === 'week' ? member.weeklyTasks : member.monthlyTasks;
                                const cols = ganttPeriod === 'week' ? 5 : 4;

                                return (
                                    <div key={idx} className="grid grid-cols-[200px_1fr] border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                                        <div className="px-4 py-3 border-r border-slate-100 flex items-center gap-2">
                                            <div className={`h-9 w-9 rounded-lg bg-${member.color}-100 text-${member.color}-600 flex items-center justify-center text-xs font-bold`}>
                                                {member.avatar}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-medium text-slate-900 text-sm truncate">{member.name}</p>
                                                <p className="text-xs text-slate-500">{member.role}</p>
                                            </div>
                                        </div>
                                        <div className="relative py-2 px-1">
                                            {/* Grid lines */}
                                            <div className={`absolute inset-0 grid grid-cols-${cols}`}>
                                                {Array(cols).fill(0).map((_, i) => (
                                                    <div key={i} className={`border-r border-slate-100 last:border-r-0 ${i === 0 && ganttPeriod === 'week' ? 'bg-blue-50/20' : ''}`}></div>
                                                ))}
                                            </div>
                                            {/* Task bars */}
                                            <div className="relative space-y-1">
                                                {tasks.map((task, taskIdx) => {
                                                    const start = ganttPeriod === 'week'
                                                        ? (task as typeof member.weeklyTasks[0]).startDay * (100 / 5)
                                                        : (task as typeof member.monthlyTasks[0]).startWeek * (100 / 4);
                                                    const width = ganttPeriod === 'week'
                                                        ? (task as typeof member.weeklyTasks[0]).days * (100 / 5)
                                                        : (task as typeof member.monthlyTasks[0]).weeks * (100 / 4);

                                                    return (
                                                        <div
                                                            key={taskIdx}
                                                            className="relative h-7 group"
                                                            style={{ marginLeft: `${start}%`, width: `${width}%` }}
                                                        >
                                                            <div className={`absolute inset-0 rounded-md overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-all ${task.status === 'done' ? 'bg-green-500' :
                                                                task.status === 'progress' ? 'bg-blue-500' : 'bg-amber-400'
                                                                }`}>
                                                                {task.status === 'progress' && (
                                                                    <div className="absolute inset-y-0 left-0 bg-blue-600 rounded-l-md" style={{ width: `${task.progress}%` }}></div>
                                                                )}
                                                                <div className="absolute inset-0 flex items-center px-2">
                                                                    <span className="text-[11px] font-medium text-white truncate">{task.name}</span>
                                                                    {task.status === 'progress' && <span className="ml-auto text-[10px] font-bold text-white/80">{task.progress}%</span>}
                                                                    {task.status === 'done' && <IconCheck size={12} className="ml-auto text-white" />}
                                                                </div>
                                                            </div>
                                                            {isLeader && (
                                                                <button className="absolute -right-1 -top-1 h-5 w-5 bg-white border border-slate-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-sm">
                                                                    <IconEdit size={10} className="text-slate-500" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <span className="text-sm text-slate-600">
                            <strong>{teamData.length}</strong> miembros · <strong>{teamData.reduce((acc, m) => acc + (ganttPeriod === 'week' ? m.weeklyTasks.length : m.monthlyTasks.length), 0)}</strong> tareas
                        </span>
                        <button className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
                            Exportar
                        </button>
                    </div>
                </div>
            )}

            {/* DAILY TASKS VIEW */}
            {projectView === 'daily' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Main task list */}
                    <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <IconCalendar size={20} className="text-slate-400" />
                                <div>
                                    <h2 className="font-bold text-slate-900">Mis Tareas de Hoy</h2>
                                    <p className="text-xs text-slate-500">Martes, 28 de Enero 2026</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <span className="text-slate-500">{completedTasks}/{dailyTasks.length} completadas</span>
                                <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-green-500 rounded-full transition-all"
                                        style={{ width: `${dailyTasks.length > 0 ? (completedTasks / dailyTasks.length) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* Add new task */}
                        <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50">
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={newTaskText}
                                    onChange={(e) => setNewTaskText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && addDailyTask()}
                                    placeholder="Agregar nueva tarea..."
                                    className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                />
                                <button
                                    onClick={addDailyTask}
                                    className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 flex items-center gap-1"
                                >
                                    <IconPlus size={16} />
                                    Agregar
                                </button>
                            </div>
                        </div>

                        {/* Task list */}
                        <div className="divide-y divide-slate-100">
                            {dailyTasks.map((task) => (
                                <div key={task.id} className={`px-5 py-3 flex items-center gap-3 group hover:bg-slate-50/50 transition-colors ${task.completed ? 'bg-green-50/30' : ''}`}>
                                    <button
                                        onClick={() => toggleTask(task.id)}
                                        className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
                                            ? 'bg-green-500 border-green-500 text-white'
                                            : 'border-slate-300 hover:border-green-500'
                                            }`}
                                    >
                                        {task.completed && <IconCheck size={14} />}
                                    </button>
                                    <span className={`flex-1 text-sm ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                        {task.text}
                                    </span>
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <input
                                            type="number"
                                            value={task.hours || ''}
                                            onChange={(e) => setDailyTasks(dailyTasks.map(t => t.id === task.id ? { ...t, hours: parseFloat(e.target.value) || 0 } : t))}
                                            placeholder="Hrs"
                                            className="w-16 px-2 py-1 text-xs border border-slate-200 rounded text-center"
                                        />
                                        <button
                                            onClick={() => removeTask(task.id)}
                                            className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                                        >
                                            <IconTrash size={14} />
                                        </button>
                                    </div>
                                    {task.hours > 0 && (
                                        <span className="text-xs text-slate-400 flex items-center gap-1 group-hover:hidden">
                                            <IconClock size={12} />
                                            {task.hours}h
                                        </span>
                                    )}
                                </div>
                            ))}
                            {dailyTasks.length === 0 && (
                                <div className="px-5 py-12 text-center text-slate-400">
                                    <IconList size={32} className="mx-auto mb-2 opacity-50" />
                                    <p className="text-sm">No hay tareas para hoy</p>
                                    <p className="text-xs">Agrega tu primera tarea arriba</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Summary sidebar */}
                    <div className="space-y-4">
                        {/* Today's summary */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                            <h3 className="font-bold text-slate-900 mb-4">Resumen del Día</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Tareas completadas</span>
                                    <span className="text-sm font-bold text-green-600">{completedTasks}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Tareas pendientes</span>
                                    <span className="text-sm font-bold text-amber-600">{dailyTasks.length - completedTasks}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Horas registradas</span>
                                    <span className="text-sm font-bold text-slate-900">{totalHours}h</span>
                                </div>
                            </div>
                        </div>

                        {/* Assigned tasks from leader */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-5">
                            <div className="flex items-center gap-2 mb-4">
                                <IconUser size={18} className="text-blue-600" />
                                <h3 className="font-bold text-slate-900">Tareas Asignadas</h3>
                            </div>
                            <p className="text-xs text-slate-600 mb-3">Del cronograma semanal:</p>
                            <div className="space-y-2">
                                <div className="bg-white rounded-lg p-3 border border-blue-100">
                                    <p className="text-sm font-medium text-slate-900">Dashboard Logística</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xs text-slate-500">70% completado</span>
                                        <span className="text-xs text-blue-600 font-medium">Lun-Mié</span>
                                    </div>
                                </div>
                                <div className="bg-white rounded-lg p-3 border border-amber-100">
                                    <p className="text-sm font-medium text-slate-900">Code Review</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xs text-slate-500">Pendiente</span>
                                        <span className="text-xs text-amber-600 font-medium">Vie</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectsView;
