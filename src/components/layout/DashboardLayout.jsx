import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Menu } from 'lucide-react';

const DashboardLayout = ({ children, role }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-900 flex text-slate-100 font-sans overflow-hidden">
            <Sidebar
                role={role}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col w-full md:ml-64 transition-all duration-300 relative h-screen">
                {/* Mobile Header Override for Menu Button */}
                <div className="md:hidden absolute top-4 left-4 z-40">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 bg-slate-800/50 backdrop-blur-md rounded-lg border border-white/10 text-white shadow-lg"
                    >
                        <Menu size={24} />
                    </button>
                </div>

                <Navbar role={role} />

                <main className="flex-1 p-6 md:p-8 overflow-y-auto overflow-x-hidden relative scroll-smooth">
                    <div className="absolute top-0 left-0 w-full h-96 bg-blue-500/5 rounded-full blur-3xl -z-10 translate-y-[-50%] pointer-events-none" />
                    <div className="absolute top-40 right-40 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
