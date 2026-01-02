import React from 'react';
import GlassCard from '../ui/GlassCard';
import * as Icons from 'lucide-react';
import Badge from '../ui/Badge';

const DepartmentGrid = ({ departments }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {departments.map((dept) => {
                const Icon = Icons[dept.icon] || Icons.Activity;
                return (
                    <GlassCard key={dept.id} hoverEffect className="flex flex-col gap-4 group">
                        <div className="flex items-start justify-between">
                            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-300 group-hover:scale-110 transition-transform duration-300">
                                <Icon size={24} />
                            </div>
                            {dept.hasEmergency && (
                                <Badge variant="danger" className="animate-pulse">Emergency</Badge>
                            )}
                        </div>

                        <div>
                            <h3 className="font-bold text-lg mb-1">{dept.name}</h3>
                            <p className="text-slate-400 text-sm">{dept.doctorCount} Doctors • {dept.appointments} Appts</p>
                        </div>

                        <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5">
                            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Status</span>
                            <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${dept.hasEmergency ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                                <span className="text-sm text-slate-300">{dept.hasEmergency ? 'High Load' : 'Normal'}</span>
                            </div>
                        </div>
                    </GlassCard>
                );
            })}
        </div>
    );
};

export default DepartmentGrid;
