import React from 'react';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { Clock, User, FileText, CheckCircle } from 'lucide-react';

const AppointmentTimeline = ({ appointments, title }) => {
    return (
        <GlassCard className="h-full">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Clock className="text-blue-400" />
                {title}
            </h3>
            <div className="relative border-l-2 border-white/10 ml-3 space-y-8 pb-4">
                {appointments.map((apt, index) => (
                    <div key={apt.id} className="relative pl-8 group">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-slate-900 transition-colors duration-300 ${apt.status === 'Completed' ? 'bg-emerald-500' :
                                apt.status === 'In Progress' ? 'bg-blue-500' :
                                    'bg-slate-500'
                            }`} />

                        <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-mono text-blue-300 text-sm">{apt.time}</span>
                                <Badge variant={
                                    apt.status === 'Completed' ? 'success' :
                                        apt.status === 'In Progress' ? 'info' :
                                            'neutral'
                                }>
                                    {apt.status}
                                </Badge>
                            </div>

                            <h4 className="font-bold text-lg mb-1">{apt.patient}</h4>
                            <div className="flex items-center gap-4 text-sm text-slate-400">
                                <span className="flex items-center gap-1">
                                    <User size={14} /> {apt.type}
                                </span>
                                {apt.status === 'Completed' && (
                                    <span className="flex items-center gap-1 text-emerald-400">
                                        <CheckCircle size={14} /> Done
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {appointments.length === 0 && (
                    <div className="pl-8 text-slate-500 italic">No appointments scheduled.</div>
                )}
            </div>
        </GlassCard>
    );
};

export default AppointmentTimeline;
