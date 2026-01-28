import React from 'react';
import { IconLayoutDashboard, IconCpu, IconBook } from '@tabler/icons-react';

const NavBar: React.FC = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xs">IT</div>
        <span className="font-semibold text-lg tracking-tight text-slate-900">Gestión & Tickets</span>
      </div>

      <div className="flex items-center gap-2 bg-slate-100/50 p-1 rounded-lg">
        <a className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-md" href="#/">
          <IconLayoutDashboard size={16} /> <span>Gestión</span>
        </a>
        <a className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-md" href="#/operations">
          <IconCpu size={16} /> <span>Operaciones</span>
        </a>
        <a className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-md" href="#/wiki">
          <IconBook size={16} /> <span>Wiki</span>
        </a>
      </div>

      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
