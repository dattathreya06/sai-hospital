import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, User, Shield, Stethoscope, ClipboardList, ArrowRight, Lock } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState('admin');
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate login delay
        setTimeout(() => {
            navigate(`/${role}`);
        }, 1000);
    };

    const ROLES = [
        { id: 'admin', label: 'Admin', icon: Shield, color: 'from-blue-500 to-cyan-500' },
        { id: 'doctor', label: 'Doctor', icon: Stethoscope, color: 'from-emerald-500 to-teal-500' },
        { id: 'receptionist', label: 'Receptionist', icon: ClipboardList, color: 'from-purple-500 to-pink-500' },
    ];

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-900">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-md relative z-10 perspective-1000">
                <div className="glass p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl animate-fade-in-up">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
                            <Activity className="text-white w-8 h-8" />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                        <p className="text-slate-400">Sign in to S.A.I Hospital Management System</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="grid grid-cols-3 gap-2 mb-6 p-1 bg-slate-900/50 rounded-xl border border-white/5">
                            {ROLES.map((r) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => setRole(r.id)}
                                    className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-300 ${role === r.id
                                            ? 'bg-white/10 text-white shadow-lg'
                                            : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                                        }`}
                                >
                                    <r.icon size={20} className={role === r.id ? `text-${r.color.split(' ')[1].replace('to-', '')}` : ''} />
                                    <span className="text-xs font-medium">{r.label}</span>
                                </button>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <div className="group relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium"
                                    defaultValue="admin@saihospital.com"
                                />
                            </div>
                            <div className="group relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium"
                                    defaultValue="password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl font-bold text-white text-lg flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${loading ? 'cursor-not-allowed opacity-80' : ''
                                } bg-gradient-to-r ${ROLES.find(r => r.id === role).color} shadow-lg`}
                        >
                            {loading ? (
                                <span className="animate-pulse">Signing in...</span>
                            ) : (
                                <>
                                    Sign In <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-xs text-slate-500">
                        <p>Secure Enterprise Portal • S.A.I Hospital Group</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
