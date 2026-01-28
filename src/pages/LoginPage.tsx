import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';
import { IconLogin, IconShieldCheck, IconUser, IconKey } from '@tabler/icons-react';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState<UserRole>('developer');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await login(email, password, selectedRole);
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const roles = [
        { value: 'developer' as UserRole, label: 'Desarrollador', icon: IconUser, color: 'blue' },
        { value: 'tech_lead' as UserRole, label: 'Líder Técnico', icon: IconShieldCheck, color: 'purple' },
        { value: 'admin' as UserRole, label: 'Administrador', icon: IconKey, color: 'slate' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>

            <div className="w-full max-w-md relative">
                {/* Logo/Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center h-16 w-16 bg-slate-900 rounded-2xl mb-4 shadow-xl">
                        <span className="text-2xl font-black text-white">IT</span>
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">AST-GESTIÓN</h1>
                    <p className="text-sm text-slate-500">Sistema de Gestión Empresarial</p>
                </div>

                {/* Login Card */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-slate-900 mb-1">Iniciar Sesión</h2>
                        <p className="text-sm text-slate-500">Accede a tu panel de control</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                                Correo Electrónico
                            </label>
                            <div className="relative">
                                <IconUser size={18} className="absolute left-4 top-3.5 text-slate-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="tu.nombre@ast.cl"
                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none focus:bg-white"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                                Contraseña
                            </label>
                            <div className="relative">
                                <IconKey size={18} className="absolute left-4 top-3.5 text-slate-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none focus:bg-white"
                                    required
                                />
                            </div>
                        </div>

                        {/* Role Selection (Demo purposes) */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">
                                Rol (Demo)
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                                {roles.map((role) => {
                                    const Icon = role.icon;
                                    return (
                                        <button
                                            key={role.value}
                                            type="button"
                                            onClick={() => setSelectedRole(role.value)}
                                            className={`p-3 rounded-xl border-2 transition-all ${selectedRole === role.value
                                                ? `border-${role.color}-500 bg-${role.color}-50`
                                                : 'border-slate-200 bg-white hover:border-slate-300'
                                                }`}
                                        >
                                            <Icon size={20} className={`mx-auto mb-1 ${selectedRole === role.value ? `text-${role.color}-600` : 'text-slate-400'
                                                }`} />
                                            <span className={`text-[10px] font-bold block ${selectedRole === role.value ? `text-${role.color}-700` : 'text-slate-500'
                                                }`}>
                                                {role.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-slate-200 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
                        >
                            {isLoading ? (
                                <>
                                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Iniciando sesión...
                                </>
                            ) : (
                                <>
                                    <IconLogin size={18} />
                                    Iniciar Sesión
                                </>
                            )}
                        </button>
                    </form>

                    {/* Demo Info */}
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                        <p className="text-xs text-blue-800 font-medium">
                            <strong>Demo:</strong> Usa cualquier email/contraseña y selecciona un rol para probar el sistema.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-xs text-slate-400 mt-6">
                    AST Networks © 2026 • Departamento I+D+I
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
