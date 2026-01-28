// Layout.tsx - Optimizado
import React from 'react';
import Navbar from './Navbar';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div className="h-screen bg-slate-50 text-slate-800 antialiased flex flex-col">
            <Navbar />
            <main className="flex-1 overflow-hidden px-4 py-4 md:px-6 md:py-6">
                <div className="h-full max-w-8xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default MainLayout;