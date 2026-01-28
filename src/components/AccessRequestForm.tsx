import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
    IconMapPin,
    IconClock,
    IconAlertCircle,
    IconPlus,
    IconX,
    IconCheck
} from '@tabler/icons-react';

interface Port {
    id: string;
    number: string;
    protocol: 'TCP' | 'UDP';
}

const AccessRequestForm: React.FC = () => {
    const { user } = useAuth();
    const [ports, setPorts] = useState<Port[]>([
        { id: '1', number: '', protocol: 'TCP' }
    ]);
    const [activityType, setActivityType] = useState<string>('deployment');
    const [impactLevel, setImpactLevel] = useState<string>('none');
    const [acceptTerms, setAcceptTerms] = useState(false);

    const addPort = () => {
        if (ports.length < 4) {
            setPorts([...ports, { id: Date.now().toString(), number: '', protocol: 'TCP' }]);
        }
    };

    const removePort = (id: string) => {
        if (ports.length > 1) {
            setPorts(ports.filter(p => p.id !== id));
        }
    };

    const updatePort = (id: string, field: 'number' | 'protocol', value: string) => {
        setPorts(ports.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Solicitud enviada correctamente! (Demo)');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-slate-200 p-4">
            {/* Header del formulario */}
            <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">Nueva Solicitud de Acceso</h2>
                <p className="text-xs text-slate-500">Complete todos los campos para solicitar acceso al sistema</p>
            </div>

            {/* Grid principal: 3 columnas para pantallas grandes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                
                {/* Columna 1: Información básica */}
                <div className="space-y-4">
                    {/* Datos del solicitante */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <span className="h-6 w-6 bg-blue-50 text-blue-600 rounded flex items-center justify-center text-xs font-bold">1</span>
                            Datos del Solicitante
                        </h3>
                        <div className="space-y-2">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Nombre</label>
                                <input
                                    type="text"
                                    value={user?.name || ''}
                                    readOnly
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Área / Rol</label>
                                <input
                                    type="text"
                                    value={user?.area || ''}
                                    readOnly
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Correo</label>
                                <input
                                    type="email"
                                    value={user?.email || ''}
                                    readOnly
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Tipo de actividad */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-2">Tipo de Actividad</h3>
                        <div className="grid grid-cols-2 gap-1.5">
                            {[
                                { value: 'maintenance', label: 'Mantenimiento', icon: '🔧' },
                                { value: 'deployment', label: 'Despliegue', icon: '🚀' },
                                { value: 'support', label: 'Soporte', icon: '🛠️' },
                                { value: 'review', label: 'Revisión', icon: '🔍' }
                            ].map(type => (
                                <label key={type.value} className={`flex flex-col items-center justify-center p-2 border rounded cursor-pointer transition-all ${activityType === type.value
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-slate-200 hover:bg-slate-50'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="activityType"
                                        value={type.value}
                                        checked={activityType === type.value}
                                        onChange={(e) => setActivityType(e.target.value)}
                                        className="hidden"
                                    />
                                    <span className="text-lg mb-1">{type.icon}</span>
                                    <span className="text-xs font-medium text-slate-700 text-center">{type.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Columna 2: Información de red y sistema */}
                <div className="space-y-4">
                    {/* IPs */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <span className="h-6 w-6 bg-purple-50 text-purple-600 rounded flex items-center justify-center text-xs font-bold">2</span>
                            Direcciones IP
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Origen</label>
                                <input
                                    type="text"
                                    placeholder="10.30.7.229"
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20 focus:border-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Destino</label>
                                <input
                                    type="text"
                                    placeholder="10.10.7.41"
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20 focus:border-blue-500"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Puertos */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-sm font-bold text-slate-900">Puertos</h3>
                            <button
                                type="button"
                                onClick={addPort}
                                disabled={ports.length >= 4}
                                className="flex items-center gap-1 px-2 py-1 text-xs font-bold text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition-colors"
                            >
                                <IconPlus size={12} /> Agregar
                            </button>
                        </div>
                        <div className="space-y-2">
                            {ports.map((port, index) => (
                                <div key={port.id} className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-slate-400 w-8">{index + 1}.</span>
                                    <input
                                        type="text"
                                        value={port.number}
                                        onChange={(e) => updatePort(port.id, 'number', e.target.value)}
                                        placeholder="Ej: 1880"
                                        className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20"
                                    />
                                    <div className="flex bg-slate-100 rounded">
                                        <button
                                            type="button"
                                            onClick={() => updatePort(port.id, 'protocol', 'TCP')}
                                            className={`px-2 py-1 text-xs font-bold ${port.protocol === 'TCP' ? 'bg-white text-slate-900' : 'text-slate-500'}`}
                                        >
                                            TCP
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => updatePort(port.id, 'protocol', 'UDP')}
                                            className={`px-2 py-1 text-xs font-bold ${port.protocol === 'UDP' ? 'bg-white text-slate-900' : 'text-slate-500'}`}
                                        >
                                            UDP
                                        </button>
                                    </div>
                                    {ports.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removePort(port.id)}
                                            className="p-1 text-red-500 hover:bg-red-50 rounded"
                                        >
                                            <IconX size={14} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sistema */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-2">Sistema / Servicio</h3>
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Nombre del sistema (Ej: Wisensor)"
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Servidor / Servicio (Ej: IDI-LNXPWisensor)"
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20"
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Columna 3: Tiempo, impacto y descripción */}
                <div className="space-y-4">
                    {/* Ventana de tiempo */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <span className="h-6 w-6 bg-amber-50 text-amber-600 rounded flex items-center justify-center text-xs font-bold">3</span>
                            Ventana de Tiempo
                        </h3>
                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Fecha</label>
                                <input
                                    type="date"
                                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Inicio</label>
                                <input
                                    type="time"
                                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Fin</label>
                                <input
                                    type="time"
                                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-blue-500/20"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Impacto */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-2">Nivel de Impacto</h3>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { value: 'none', label: 'Bajo', description: 'Sin impacto', color: 'green' },
                                { value: 'controlled', label: 'Medio', description: 'Controlado', color: 'amber' },
                                { value: 'temporary', label: 'Alto', description: 'Indisponibilidad', color: 'red' }
                            ].map(impact => (
                                <label key={impact.value} className={`flex flex-col items-center p-2 border rounded cursor-pointer ${impactLevel === impact.value
                                        ? `border-${impact.color}-500 bg-${impact.color}-50`
                                        : 'border-slate-200 hover:bg-slate-50'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="impactLevel"
                                        value={impact.value}
                                        checked={impactLevel === impact.value}
                                        onChange={(e) => setImpactLevel(e.target.value)}
                                        className="hidden"
                                    />
                                    <div className={`h-3 w-3 rounded-full bg-${impact.color}-500 mb-1`}></div>
                                    <span className="text-xs font-bold text-slate-900">{impact.label}</span>
                                    <span className="text-[10px] text-slate-500 text-center">{impact.description}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Descripción */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-2">Descripción de la Actividad</h3>
                        <textarea
                            rows={4}
                            placeholder="Describa detalladamente la actividad a realizar..."
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm resize-none focus:ring-1 focus:ring-blue-500/20 focus:border-blue-500"
                            required
                        ></textarea>
                    </div>

                    {/* Términos y botones */}
                    <div className="pt-2">
                        <div className="flex items-start gap-2 p-3 bg-slate-50 border border-slate-200 rounded">
                            <input
                                type="checkbox"
                                checked={acceptTerms}
                                onChange={(e) => setAcceptTerms(e.target.checked)}
                                className="w-4 h-4 text-blue-600 rounded border-slate-300 mt-0.5"
                                required
                            />
                            <div>
                                <div className="text-xs font-bold text-slate-900">Acepto términos y condiciones</div>
                                <p className="text-xs text-slate-600 mt-0.5">
                                    Declaro que el acceso será utilizado exclusivamente para la actividad indicada.
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="button"
                                className="px-4 py-2 border border-slate-200 text-slate-700 font-bold rounded text-sm hover:bg-slate-50 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={!acceptTerms}
                                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded text-sm shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                            >
                                <IconCheck size={16} />
                                Enviar Solicitud
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default AccessRequestForm;