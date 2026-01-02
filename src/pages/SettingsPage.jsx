import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import GlassCard from '../components/ui/GlassCard';
import { User, Bell, Lock, Globe, Moon, Save } from 'lucide-react';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'appearance', label: 'Appearance', icon: Moon },
    ];

    return (
        <DashboardLayout role="admin"> {/* Defaulting role for viewing, dynamic role would be better but this works for shared layout */}
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold mb-8">Settings</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Tabs */}
                    <GlassCard className="p-2 space-y-1 h-fit">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id
                                        ? 'bg-blue-500/20 text-blue-300'
                                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                                    }`}
                            >
                                <tab.icon size={18} />
                                <span className="font-medium">{tab.label}</span>
                            </button>
                        ))}
                    </GlassCard>

                    {/* Content */}
                    <div className="md:col-span-3 space-y-6">
                        <GlassCard>
                            <h2 className="text-xl font-bold mb-6 capitalize">{activeTab} Settings</h2>

                            {activeTab === 'profile' && (
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-20 h-20 rounded-full bg-slate-700 flex items-center justify-center text-abmer-500 text-2xl font-bold">
                                            <User size={40} className="text-slate-400" />
                                        </div>
                                        <div>
                                            <button className="px-4 py-2 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30 text-sm font-semibold hover:bg-blue-500/30 transition-all">
                                                Change Avatar
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm text-slate-400 mb-1">First Name</label>
                                            <input type="text" defaultValue="Admin" className="w-full px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-slate-400 mb-1">Last Name</label>
                                            <input type="text" defaultValue="User" className="w-full px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-sm text-slate-400 mb-1">Email Address</label>
                                            <input type="email" defaultValue="admin@saihospital.com" className="w-full px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="space-y-4">
                                    {['Email Notifications', 'Push Notifications', 'Emergency Alerts', 'Weekly Reports'].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                                            <span className="text-slate-200">{item}</span>
                                            <div className="w-10 h-6 bg-blue-500/20 rounded-full relative cursor-pointer border border-blue-500/30">
                                                <div className="absolute right-1 top-1 w-4 h-4 bg-blue-400 rounded-full shadow-lg" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                                <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-bold text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all">
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default SettingsPage;
