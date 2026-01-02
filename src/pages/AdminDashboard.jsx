import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/admin/StatCard';
import EmergencyMonitor from '../components/admin/EmergencyMonitor';
import FinancialChart from '../components/admin/FinancialChart';
import DoctorTable from '../components/admin/DoctorTable';
import DepartmentGrid from '../components/admin/DepartmentGrid';
import { Users, Calendar, Activity, DollarSign } from 'lucide-react';
import { STATS, EMERGENCY_CASES, DOCTORS, DEPARTMENTS } from '../data/mockData';

const AdminDashboard = () => {
    return (
        <DashboardLayout role="admin">
            <div className="space-y-8">
                {/* Header Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Total Doctors"
                        value={STATS.totalDoctors}
                        icon={Users}
                        color="blue"
                        trend="12%"
                        trendUp={true}
                    />
                    <StatCard
                        title="Appointments"
                        value={STATS.appointmentsToday}
                        icon={Calendar}
                        color="purple"
                        trend="5%"
                        trendUp={true}
                    />
                    <StatCard
                        title="Emergency Cases"
                        value={STATS.emergencyActive}
                        icon={Activity}
                        color="rose"
                        trend="2"
                        trendUp={false}
                    />
                    <StatCard
                        title="Revenue"
                        value={`$${STATS.revenue.toLocaleString()}`}
                        icon={DollarSign}
                        color="green"
                        trend="18%"
                        trendUp={true}
                    />
                </div>

                {/* Emergency Monitor & Financials */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[400px]">
                    <EmergencyMonitor cases={EMERGENCY_CASES} />
                    <FinancialChart />
                </div>

                {/* Departments */}
                <div>
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Activity className="text-blue-400" />
                        Department Overview
                    </h2>
                    <DepartmentGrid departments={DEPARTMENTS} />
                </div>

                {/* Doctor Management */}
                <DoctorTable doctors={DOCTORS} />
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
