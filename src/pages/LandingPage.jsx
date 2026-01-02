import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, Shield, Stethoscope, Heart, Brain, Bone } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { DEPARTMENTS } from '../data/mockData';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-900 text-slate-50 overflow-x-hidden relative">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-purple-500/10 rounded-full blur-[120px]" />
            </div>

            {/* Navbar */}
            <nav className="relative z-50 px-6 py-6 flex items-center justify-between max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Activity className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-200">
                        S.A.I Hospital
                    </span>
                </div>
                <button
                    onClick={() => navigate('/login')}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition-all font-semibold flex items-center gap-2 group"
                >
                    Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </nav>

            {/* Hero Section */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
                <div className="mb-6 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium animate-fade-in-up">
                    World-Class Healthcare Management
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
                    Advanced Logic in<br />Healthcare
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
                    Experience the future of hospital management with our state-of-the-art digital ecosystem. Streamlining patient care, critical emergencies, and departmental efficiency.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <button
                        onClick={() => navigate('/login')}
                        className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all"
                    >
                        Access Portal
                    </button>
                    <button className="px-8 py-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-white/10 text-white font-semibold text-lg hover:scale-[1.02] transition-all">
                        Learn More
                    </button>
                </div>
            </div>

            {/* Specialties Grid */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
                <h2 className="text-3xl font-bold text-center mb-12">Our Centers of Excellence</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {DEPARTMENTS.slice(0, 8).map((dept) => (
                        <GlassCard key={dept.id} hoverEffect className="group cursor-default">
                            <div className="mb-4 p-3 rounded-lg bg-blue-500/10 w-fit group-hover:bg-blue-500/20 transition-colors">
                                <Shield className="text-blue-400" size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{dept.name}</h3>
                            <p className="text-slate-400 text-sm">Top-tier specialists and advanced robotic technologies.</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
