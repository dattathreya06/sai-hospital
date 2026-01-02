import React from 'react';
import GlassCard from '../ui/GlassCard';
import { User, Calendar, FileText, ChevronRight } from 'lucide-react';

const PatientHistoryCard = () => {
    const histories = [
        { id: 1, name: "Alice Cooper", date: "Jan 1, 2026", diagnosis: "Hypertension Checkup", status: "Stable" },
        { id: 2, name: "Bob Marley", date: "Dec 28, 2025", diagnosis: "Viral Fever", status: "Recovered" },
        { id: 3, name: "Charlie Chaplin", date: "Dec 25, 2025", diagnosis: "Minor Fracture", status: "Healing" },
    ];

    return (
        <GlassCard>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <FileText className="text-purple-400" />
                    Recent Patient History
                </h3>
                <button className="text-sm text-blue-300 hover:text-blue-200">View All</button>
            </div>

            <div className="space-y-4">
                {histories.map((record) => (
                    <div key={record.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-300">
                                <User size={20} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-200 group-hover:text-blue-300 transition-colors">{record.name}</h4>
                                <p className="text-xs text-slate-500 flex items-center gap-2">
                                    <Calendar size={12} /> {record.date}
                                </p>
                            </div>
                        </div>

                        <div className="text-right">
                            <p className="text-sm font-medium text-slate-300">{record.diagnosis}</p>
                            <p className="text-xs text-emerald-400">{record.status}</p>
                        </div>

                        <ChevronRight className="text-slate-600 group-hover:text-white transition-colors" size={18} />
                    </div>
                ))}
            </div>
        </GlassCard>
    );
};

export default PatientHistoryCard;
