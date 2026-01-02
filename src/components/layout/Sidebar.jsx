import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Calendar,
    Activity,
    Settings,
    LogOut,
    Stethoscope,
    ClipboardList,
    X
} from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar = ({ role, isOpen, onClose }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        // Add any cleanup logic here if needed (clearing tokens, etc)
        navigate('/login');
    };



    const LINKS = [
        { name: 'Dashboard', path: `/${role}`, icon: LayoutDashboard },
        role === 'admin' && { name: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
        role === 'admin' && { name: 'Departments', path: '/admin/departments', icon: Activity },
        role === 'doctor' && { name: 'Appointments', path: '/doctor/appointments', icon: Calendar },
        role === 'doctor' && { name: 'Patients', path: '/doctor/patients', icon: Users },
        role === 'receptionist' && { name: 'Queue', path: '/receptionist/queue', icon: ClipboardList },
        role === 'receptionist' && { name: 'Book Appointment', path: '/receptionist/book', icon: Calendar },
        { name: 'Settings', path: '/settings', icon: Settings },
    ].filter(Boolean);

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={clsx(
                    "fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-40 transition-opacity md:hidden",
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Sidebar Content */}
            <aside className={clsx(
                "fixed left-0 top-0 h-full w-64 bg-slate-900/90 backdrop-blur-xl border-r border-white/10 z-50 flex flex-col transition-transform duration-300 transform md:translate-x-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                            <Activity className="text-white w-5 h-5" />
                        </div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-200">
                            S.A.I Hospital
                        </h1>
                    </div>
                    <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {LINKS.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={() => onClose()} // Close sidebar on mobile click
                            className={({ isActive }) => clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group',
                                isActive
                                    ? 'bg-blue-500/20 text-blue-300 shadow-lg shadow-blue-500/10'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            )}
                            end={link.path === `/${role}`}
                        >
                            <link.icon size={20} className="transition-transform group-hover:scale-110" />
                            <span className="font-medium">{link.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
