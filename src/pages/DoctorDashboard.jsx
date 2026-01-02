import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import AppointmentTimeline from '../components/doctor/AppointmentTimeline';
import PatientHistoryCard from '../components/doctor/PatientHistoryCard';
import StatCard from '../components/admin/StatCard';
import { Users, Clock, AlertCircle } from 'lucide-react';
import { APPOINTMENTS_TODAY } from '../data/mockData';
import GlassCard from '../components/ui/GlassCard';

const DoctorDashboard = () => {
    return (
        <DashboardLayout role="doctor">
            <div className="space-y-8">
                {/* Welcome & Stats */}
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-300 mb-2">
                            Welcome back, Dr. Sarah
                        </h1>
                        <p className="text-slate-400">You have 4 appointments scheduled for today.</p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <StatCard title="Waiting" value="3" icon={Users} color="blue" />
                        <StatCard title="Remaining" value="4h" icon={Clock} color="purple" />
                    </div>
                </div>

                {/* Emergency Alert (Simplified) */}
                <GlassCard className="border-l-4 border-l-rose-500 bg-rose-900/10 flex items-center gap-4">
                    <div className="p-3 rounded-full bg-rose-500/20 text-rose-400 animate-pulse">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-rose-100">Emergency Alert: OT Request</h3>
                        <p className="text-rose-300/80 text-sm">Patient ID #8922 needs immediate attention in Ward A2.</p>
                    </div>
                    <button className="ml-auto px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-rose-500/20">
                        Respond
                    </button>
                </GlassCard>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <AppointmentTimeline appointments={APPOINTMENTS_TODAY} title="Today's Schedule" />
                    </div>
                    <div className="space-y-8">
                        <PatientHistoryCard />
                        <GlassCard>
                            <h3 className="font-bold mb-4">Department Insights</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">Bed Occupancy</span>
                                    <span className="text-blue-300 font-bold">85%</span>
                                </div>
                                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                                    <div className="bg-blue-500 h-full w-[85%]" />
                                </div>

                                <div className="flex justify-between text-sm mt-4">
                                    <span className="text-slate-400">Surgery Success Rate</span>
                                    <span className="text-emerald-300 font-bold">98%</span>
                                </div>
                                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                                    <div className="bg-emerald-500 h-full w-[98%]" />
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default DoctorDashboard;
