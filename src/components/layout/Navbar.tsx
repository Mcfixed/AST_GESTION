import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IconLayoutDashboard, IconSettings, IconBook, IconLogout } from '@tabler/icons-react';
import { useAuth } from '../../context/AuthContext';

const Navbar: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const navItems = [
        { label: 'Gestión', path: '/', icon: IconLayoutDashboard },
        { label: 'Operaciones', path: '/operaciones', icon: IconSettings },
        { label: 'Wiki', path: '/wiki', icon: IconBook },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                    IT
                </div>
                <span className="font-semibold text-lg tracking-tight text-slate-900">
                    AST-GESTIÓN
                </span>
            </div>

            <div className="flex bg-slate-100/50 p-1 rounded-lg">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`px-4 py-1.5 flex items-center gap-2 text-sm font-medium transition rounded-md ${isActive
                                    ? 'bg-white shadow-sm text-slate-900'
                                    : 'text-slate-500 hover:text-slate-900'
                                }`}
                        >
                            <Icon size={16} />
                            {item.label}
                        </Link>
                    );
                })}
            </div>

            <div className="flex items-center gap-4">
                <div className="text-right">
                    <div className="text-sm font-semibold text-slate-900">{user?.name}</div>
                    <div className="text-xs text-slate-500">{user?.area}</div>
                </div>
                <button
                    onClick={handleLogout}
                    className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="Cerrar sesión"
                >
                    <IconLogout size={20} />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
