import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';
import Badge from '../ui/Badge';

const Navbar = ({ role }) => {
    return (
        <header className="h-20 px-8 flex items-center justify-between border-b border-white/10 bg-slate-900/50 backdrop-blur-lg sticky top-0 z-40">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search patients, doctors, or records..."
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent placeholder:text-slate-500 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-white">Administrator</p>
                        <p className="text-xs text-slate-400 capitalize">{role}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 p-[2px]">
                        <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                            <UserCircle className="w-full h-full text-slate-300" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
