import React from 'react';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { MoreHorizontal } from 'lucide-react';

const DoctorTable = ({ doctors }) => {
    const statusColor = {
        'Available': 'success',
        'In Surgery': 'warning',
        'On Break': 'neutral',
        'Off Duty': 'neutral',
    };

    return (
        <GlassCard className="overflow-hidden p-0">
            <div className="p-6 border-b border-white/10">
                <h3 className="text-lg font-bold">Doctor List</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 text-slate-400 text-sm">
                            <th className="p-4 font-medium">Doctor Name</th>
                            <th className="p-4 font-medium">Department</th>
                            <th className="p-4 font-medium">Status</th>
                            <th className="p-4 font-medium">Shift</th>
                            <th className="p-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                        {doctors.map((doctor) => (
                            <tr key={doctor.id} className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-semibold text-white">{doctor.name}</td>
                                <td className="p-4 text-slate-300">{doctor.dept}</td>
                                <td className="p-4">
                                    <Badge variant={statusColor[doctor.status] || 'neutral'}>
                                        {doctor.status}
                                    </Badge>
                                </td>
                                <td className="p-4 text-slate-300">{doctor.shift}</td>
                                <td className="p-4 text-right">
                                    <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white">
                                        <MoreHorizontal size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </GlassCard>
    );
};

export default DoctorTable;
