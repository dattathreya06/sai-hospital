import React, { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import { Calendar, User, Clock, Stethoscope, AlertTriangle } from 'lucide-react';
import { DOCTORS, DEPARTMENTS } from '../../data/mockData';

const BookingForm = () => {
    const [isEmergency, setIsEmergency] = useState(false);

    return (
        <GlassCard className={`h-full ${isEmergency ? 'border-rose-500/50 shadow-rose-500/20' : ''}`}>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Calendar className="text-blue-400" />
                    New Appointment
                </h3>
                <button
                    onClick={() => setIsEmergency(!isEmergency)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all ${isEmergency
                            ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                            : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                        }`}
                >
                    <AlertTriangle size={18} />
                    {isEmergency ? 'EMERGENCY MODE' : 'Normal Booking'}
                </button>
            </div>

            <form className="space-y-4">
                <div>
                    <label className="block text-sm text-slate-400 mb-1">Patient Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Enter patient name"
                            className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Department</label>
                        <div className="relative">
                            <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <select className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none">
                                <option value="">Select Dept</option>
                                {DEPARTMENTS.map(dept => (
                                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Doctor</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <select className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none">
                                <option value="">Select Doctor</option>
                                {DOCTORS.map(doc => (
                                    <option key={doc.id} value={doc.name}>{doc.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Date</label>
                        <div className="relative">
                            <input
                                type="date"
                                className="w-full pl-4 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Time</label>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="time"
                                className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    className={`w-full py-3 rounded-xl font-bold mt-4 transition-all ${isEmergency
                            ? 'bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 shadow-lg shadow-rose-500/30'
                            : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-lg shadow-blue-500/30'
                        }`}
                >
                    {isEmergency ? 'Confirm Emergency Admission' : 'Book Appointment'}
                </button>
            </form>
        </GlassCard>
    );
};

export default BookingForm;
