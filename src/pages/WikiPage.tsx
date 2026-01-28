import React from 'react';
import {
    IconSearch,
    IconFileTypePdf,
    IconFileDescription,
    IconDownload,
    IconCode,
    IconCpu,
    IconPlus
} from '@tabler/icons-react';

const WikiPage: React.FC = () => {
    return (
        <div className="space-y-12">
            {/* Search Header */}
            <div className="text-center py-6">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">¿Qué necesitas consultar hoy?</h1>
                <div className="max-w-xl mx-auto relative">
                    <input
                        type="text"
                        placeholder="Buscar en ISO, tutoriales, esquemas..."
                        className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                    />
                    <IconSearch className="text-slate-400 absolute left-4 top-3.5" size={20} />
                </div>
                <div className="flex justify-center gap-2 mt-4 text-xs">
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 cursor-pointer transition">#Seguridad</span>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 cursor-pointer transition">#APIs</span>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 cursor-pointer transition">#Electrónica</span>
                </div>
            </div>

            {/* ISO Documentation */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Documentación Normativa (ISO)</h2>
                    <button className="text-blue-600 text-sm font-medium hover:underline">Ver repositorio completo &rarr;</button>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Documento</th>
                                <th className="px-6 py-4">Código</th>
                                <th className="px-6 py-4">Rev.</th>
                                <th className="px-6 py-4">Última Revisión</th>
                                <th className="px-6 py-4 text-right">Descargar</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            <tr className="hover:bg-slate-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 bg-red-50 text-red-600 rounded flex items-center justify-center font-bold text-[10px]">
                                            <IconFileTypePdf size={16} />
                                        </div>
                                        <span className="font-medium text-slate-900">Política de Seguridad de la Información</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">ISO-27001-04</td>
                                <td className="px-6 py-4 text-slate-900 font-medium">v2.3</td>
                                <td className="px-6 py-4 text-slate-500">20 Ene, 2026</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-700">
                                        <IconDownload size={18} />
                                    </button>
                                </td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 bg-blue-50 text-blue-600 rounded flex items-center justify-center font-bold text-[10px]">
                                            <IconFileDescription size={16} />
                                        </div>
                                        <span className="font-medium text-slate-900">Protocolo de Control de Acceso Físico</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">ISO-27001-09</td>
                                <td className="px-6 py-4 text-slate-900 font-medium">v1.0</td>
                                <td className="px-6 py-4 text-slate-500">15 Dic, 2025</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-700">
                                        <IconDownload size={18} />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <hr className="border-slate-200" />

            {/* Guides Section */}
            <section>
                <h2 className="text-lg font-bold text-slate-900 mb-6">Guías Técnicas y Onboarding</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer overflow-hidden flex flex-col h-full">
                        <div className="h-32 bg-slate-800 flex items-center justify-center relative">
                            <IconCode size={48} className="text-slate-600" />
                            <span className="absolute top-3 right-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded">BACKEND</span>
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Despliegue de API en Ubuntu</h3>
                            <p className="text-sm text-slate-500 mb-4 flex-1">Guía paso a paso para configurar Nginx, Gunicorn y el entorno virtual para producción.</p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-6 rounded-full bg-slate-200"></div>
                                    <span className="text-xs text-slate-600 font-medium">Por: Admin</span>
                                </div>
                                <span className="text-xs text-slate-400">Lectura: 10m</span>
                            </div>
                        </div>
                    </article>

                    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer overflow-hidden flex flex-col h-full">
                        <div className="h-32 bg-slate-100 flex items-center justify-center relative">
                            <IconCpu size={48} className="text-slate-300" />
                            <span className="absolute top-3 right-3 bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded">IoT</span>
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Diagrama de Conexión Sensores</h3>
                            <p className="text-sm text-slate-500 mb-4 flex-1">Esquema electrónico de cómo conectar los sensores de temperatura al módulo ESP32.</p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-6 rounded-full bg-slate-200"></div>
                                    <span className="text-xs text-slate-600 font-medium">Por: Ing. Elec.</span>
                                </div>
                                <span className="text-xs text-slate-400">PDF + Video</span>
                            </div>
                        </div>
                    </article>

                    <article className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-6 hover:bg-slate-50 transition cursor-pointer">
                        <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-3">
                            <IconPlus size={24} />
                        </div>
                        <h3 className="font-medium text-slate-900 text-sm">Crear nuevo artículo</h3>
                        <p className="text-xs text-slate-500 mt-1 max-w-[200px]">Comparte conocimiento para evitar silos de información.</p>
                    </article>

                </div>
            </section>
        </div>
    );
};

export default WikiPage;
