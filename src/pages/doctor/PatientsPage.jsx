import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PatientHistoryCard from '../../components/doctor/PatientHistoryCard';
import GlassCard from '../../components/ui/GlassCard';
import { Search, User } from 'lucide-react';

const PatientsPage = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const PATIENTS = [
        { id: 1, name: 'John Doe', age: 45, blood: 'O+', lastVisit: 'Jan 10, 2026' },
        { id: 2, name: 'Jane Smith', age: 32, blood: 'A-', lastVisit: 'Jan 12, 2026' },
        { id: 3, name: 'Robert Johnson', age: 58, blood: 'B+', lastVisit: 'Jan 05, 2026' },
        { id: 4, name: 'Emily Davis', age: 24, blood: 'AB+', lastVisit: 'Jan 15, 2026' },
        { id: 5, name: 'Michael Brown', age: 71, blood: 'O-', lastVisit: 'Dec 28, 2025' },
        { id: 6, name: 'Sarah Wilson', age: 39, blood: 'A+', lastVisit: 'Jan 08, 2026' },
    ];

    const filteredPatients = PATIENTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <DashboardLayout role="doctor">
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">My Patients</h1>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search patients..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPatients.map(p => (
                        <GlassCard key={p.id} hoverEffect className="group cursor-pointer">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold">
                                    <User />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg group-hover:text-blue-300 transition-colors">{p.name}</h3>
                                    <p className="text-sm text-slate-400">ID: #PT-202{p.id}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm text-slate-300">
                                <div className="bg-white/5 p-2 rounded">Age: {p.age}</div>
                                <div className="bg-white/5 p-2 rounded">Blood: {p.blood}</div>
                                <div className="col-span-2 bg-white/5 p-2 rounded">Last Visit: {p.lastVisit}</div>
                            </div>
                        </GlassCard>
                    ))}

                    {filteredPatients.length === 0 && (
                        <div className="col-span-full text-center py-12 text-slate-400">
                            No patients found matching "{searchQuery}"
                        </div>
                    )}
                </div>

                <div className="mt-8">
                    <h2 className="text-xl font-bold mb-4">Recent Medical Records</h2>
                    <PatientHistoryCard />
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientsPage;
