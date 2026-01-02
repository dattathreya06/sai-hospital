import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import QueueList from '../../components/receptionist/QueueList';
import StatCard from '../../components/admin/StatCard';
import { Clock, Users, ArrowRight } from 'lucide-react';
import { APPOINTMENTS_TODAY } from '../../data/mockData';

const QueuePage = () => {
    return (
        <DashboardLayout role="receptionist">
            <div className="space-y-8">
                <h1 className="text-2xl font-bold text-white">Live Queue Management</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Waiting" value="8" icon={Users} color="blue" />
                    <StatCard title="Avg Wait Time" value="15m" icon={Clock} color="purple" />
                    <StatCard title="Served Today" value="45" icon={ArrowRight} color="green" />
                </div>

                <QueueList appointments={[...APPOINTMENTS_TODAY, ...APPOINTMENTS_TODAY]} />
            </div>
        </DashboardLayout>
    );
};

export default QueuePage;
