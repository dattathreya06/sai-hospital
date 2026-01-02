import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import GlassCard from '../components/ui/GlassCard';
import { Construction, ArrowLeft } from 'lucide-react';

const PlaceholderPage = ({ role }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const pageName = location.pathname.split('/').pop().replace(/-/g, ' ').toUpperCase();

    return (
        <DashboardLayout role={role}>
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <GlassCard className="max-w-md w-full flex flex-col items-center p-12">
                    <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mb-6">
                        <Construction className="text-amber-400 w-10 h-10" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">{pageName}</h1>
                    <p className="text-slate-400 mb-8">
                        This module is currently under development. Please check back later for updates.
                    </p>
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors font-medium text-slate-300 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </GlassCard>
            </div>
        </DashboardLayout>
    );
};

export default PlaceholderPage;
