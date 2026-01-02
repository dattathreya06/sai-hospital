import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import BookingForm from '../components/receptionist/BookingForm';
import QueueList from '../components/receptionist/QueueList';
import StatCard from '../components/admin/StatCard';
import { UserPlus, Calendar, Clock, PhoneIncoming } from 'lucide-react';
import { APPOINTMENTS_TODAY } from '../data/mockData';

const ReceptionistDashboard = () => {
    return (
        <DashboardLayout role="receptionist">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Stats */}
                <div className="col-span-full grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="New Patients" value="12" icon={UserPlus} color="emerald" trend="4" trendUp={true} />
                    <StatCard title="Walk-ins" value="8" icon={PhoneIncoming} color="blue" />
                    <StatCard title="Waiting Time" value="14m" icon={Clock} color="purple" trend="2m" trendUp={false} />
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2">
                    <BookingForm />
                </div>

                <div className="lg:col-span-1">
                    <QueueList appointments={APPOINTMENTS_TODAY} />
                </div>
            </div>
        </DashboardLayout>
    );
};

export default ReceptionistDashboard;
