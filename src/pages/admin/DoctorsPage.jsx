import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import DoctorTable from '../../components/admin/DoctorTable';
import StatCard from '../../components/admin/StatCard';
import Modal from '../../components/ui/Modal';
import { UserPlus, Stethoscope, Users, Search, Activity, Filter, Save } from 'lucide-react';
import { DOCTORS } from '../../data/mockData';

const DoctorsPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [doctorsList, setDoctorsList] = useState(DOCTORS);

    // Filter Logic
    const filteredDoctors = doctorsList.filter(doc =>
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddDoctor = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newDoctor = {
            id: doctorsList.length + 1,
            name: formData.get('name'),
            specialty: formData.get('specialty'),
            patients: 0,
            status: 'Available',
            img: 'https://i.pravatar.cc/150?img=12' // Placeholder
        };
        setDoctorsList([...doctorsList, newDoctor]);
        setShowAddModal(false);
    };

    return (
        <DashboardLayout role="admin">
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">Doctor Management</h1>

                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search doctors..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors"
                        >
                            <UserPlus size={18} />
                            <span className="hidden sm:inline">Add Doctor</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Total Doctors" value={doctorsList.length} icon={Users} color="blue" />
                    <StatCard title="On Duty" value="12" icon={Stethoscope} color="green" />
                    <StatCard title="In Surgery" value="3" icon={Activity} color="rose" />
                </div>

                <DoctorTable doctors={filteredDoctors} />
            </div>

            {/* Add Doctor Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                title="Add New Doctor"
            >
                <form onSubmit={handleAddDoctor} className="space-y-4">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Full Name</label>
                        <input name="name" required className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white" placeholder="Dr. John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Specialty</label>
                        <select name="specialty" className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white">
                            <option>Cardiology</option>
                            <option>Neurology</option>
                            <option>Orthopedics</option>
                            <option>Pediatrics</option>
                        </select>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-white/5">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 px-6 py-2 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-500">
                            <Save size={18} /> Save Doctor
                        </button>
                    </div>
                </form>
            </Modal>
        </DashboardLayout>
    );
};

export default DoctorsPage;
