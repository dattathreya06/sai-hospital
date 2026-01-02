import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import DepartmentGrid from '../../components/admin/DepartmentGrid';
import Modal from '../../components/ui/Modal';
import { Activity, Plus, Filter, Search, Save } from 'lucide-react';
import { DEPARTMENTS } from '../../data/mockData';

const DepartmentsPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [deptList, setDeptList] = useState(DEPARTMENTS);

    // Filter Logic
    const filteredDepts = deptList.filter(dept =>
        dept.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddDept = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newDept = {
            id: deptList.length + 1,
            name: formData.get('name'),
            doctors: 0,
            patients: 0,
            status: 'Active'
        };
        setDeptList([...deptList, newDept]);
        setShowAddModal(false);
    };

    return (
        <DashboardLayout role="admin">
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">Hospital Departments</h1>
                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search departments..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors"
                        >
                            <Plus size={18} />
                            <span className="hidden sm:inline">Add Dept</span>
                        </button>
                    </div>
                </div>

                <DepartmentGrid departments={filteredDepts} />

                {/* Add Department Modal */}
                <Modal
                    isOpen={showAddModal}
                    onClose={() => setShowAddModal(false)}
                    title="Add New Department"
                >
                    <form onSubmit={handleAddDept} className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Department Name</label>
                            <input name="name" required className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white" placeholder="e.g., Radiology" />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Head of Department</label>
                            <input name="head" className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white" placeholder="Dr. Name" />
                        </div>
                        <div className="pt-4 flex justify-end gap-3">
                            <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-white/5">Cancel</button>
                            <button type="submit" className="flex items-center gap-2 px-6 py-2 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-500">
                                <Save size={18} /> Create Dept
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </DashboardLayout>
    );
};

export default DepartmentsPage;
