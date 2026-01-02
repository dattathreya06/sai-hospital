import React from 'react';
import GlassCard from '../ui/GlassCard';
import { Siren, Clock, User, Activity } from 'lucide-react';
import Badge from '../ui/Badge';

const EmergencyMonitor = ({ cases }) => {
    return (
        <div className="col-span-full lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2 text-rose-400 animate-pulse">
                    <Siren className="w-6 h-6" />
                    Live Emergency Monitor
                </h2>
                <Badge variant="danger">Live Feed</Badge>
            </div>

            <div className="space-y-4">
                {cases.map((ecase) => (
                    <GlassCard
                        key={ecase.id}
                        className="border-l-4 border-l-rose-500 bg-rose-900/10 backdrop-blur-xl relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-rose-500/20 transition-all duration-500" />

                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center border border-rose-500/30">
                                    <Activity className="text-rose-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">{ecase.patient}</h3>
                                    <p className="text-rose-300 font-medium">{ecase.condition}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 text-sm text-slate-300">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-slate-400" />
                                    <span>{ecase.assignedTo}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-slate-400" />
                                    <span>{ecase.time}</span>
                                </div>
                                <Badge variant="danger">{ecase.severity}</Badge>
                            </div>
                        </div>
                    </GlassCard>
                ))}
                {cases.length === 0 && (
                    <GlassCard className="text-center py-8 text-slate-400">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                            <Activity className="text-emerald-400" />
                        </div>
                        No Active Emergencies
                    </GlassCard>
                )}
            </div>
        </div>
    );
};

export default EmergencyMonitor;
