import React from 'react';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { User, Clock, MoreVertical } from 'lucide-react';

const QueueList = ({ appointments }) => {
    return (
        <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <User className="text-emerald-400" />
                    Today's Queue
                </h3>
                <Badge variant="info">{appointments.length} Pending</Badge>
            </div>

            <div className="space-y-3">
                {appointments.map((apt, index) => (
                    <div key={apt.id} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300">
                                {index + 1}
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-200">{apt.patient}</h4>
                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                    <span className="flex items-center gap-1">
                                        <User size={10} /> {apt.doctor}
                                    </span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1">
                                        <Clock size={10} /> {apt.time}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Badge variant={apt.type === 'Emergency' ? 'danger' : 'neutral'}>
                                {apt.type}
                            </Badge>
                            <button className="p-1 hover:bg-slate-700 rounded text-slate-500 hover:text-white transition-colors">
                                <MoreVertical size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </GlassCard>
    );
};

export default QueueList;
