import React from 'react';
import GlassCard from '../ui/GlassCard';

const StatCard = ({ title, value, icon: Icon, trend, trendUp, color = 'blue' }) => {
    const colorMap = {
        blue: 'bg-blue-500/20 text-blue-300',
        green: 'bg-emerald-500/20 text-emerald-300',
        rose: 'bg-rose-500/20 text-rose-300',
        purple: 'bg-purple-500/20 text-purple-300',
    };

    return (
        <GlassCard hoverEffect className="group">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                        {value}
                    </h3>
                </div>
                <div className={`p-3 rounded-xl ${colorMap[color]} transition-transform group-hover:scale-110 duration-300`}>
                    <Icon size={24} />
                </div>
            </div>
            {trend && (
                <div className="mt-4 flex items-center gap-2 text-sm">
                    <span className={trendUp ? 'text-emerald-400' : 'text-rose-400'}>
                        {trendUp ? '↑' : '↓'} {trend}
                    </span>
                    <span className="text-slate-500">vs last month</span>
                </div>
            )}
        </GlassCard>
    );
};

export default StatCard;
