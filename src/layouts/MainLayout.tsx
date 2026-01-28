import React from 'react';
import NavBar from '../components/NavBar';

const MainLayout: React.FC<{children: React.ReactNode}> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased">
      <NavBar />
      <main className="max-w-7xl mx-auto p-8">{children}</main>
    </div>
  );
};

export default MainLayout;
