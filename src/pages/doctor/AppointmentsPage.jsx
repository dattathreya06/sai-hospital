import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import AppointmentTimeline from '../../components/doctor/AppointmentTimeline';
import GlassCard from '../../components/ui/GlassCard';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';
import { APPOINTMENTS_TODAY } from '../../data/mockData';

const AppointmentsPage = () => {
    return (
        <DashboardLayout role="doctor">
            <div className="space-y-8">
                <h1 className="text-2xl font-bold text-white">My Appointments</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <GlassCard className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-blue-500/20 text-blue-300">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Scheduled</p>
                            <h3 className="text-2xl font-bold">8</h3>
                        </div>
                    </GlassCard>
                    <GlassCard className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-emerald-500/20 text-emerald-300">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Completed</p>
                            <h3 className="text-2xl font-bold">3</h3>
                        </div>
                    </GlassCard>
                    <GlassCard className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-rose-500/20 text-rose-300">
                            <XCircle size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Cancelled</p>
                            <h3 className="text-2xl font-bold">1</h3>
                        </div>
                    </GlassCard>
                </div>

                <AppointmentTimeline appointments={APPOINTMENTS_TODAY} title="Full Schedule" />
            </div>
        </DashboardLayout>
    );
};

export default AppointmentsPage;
