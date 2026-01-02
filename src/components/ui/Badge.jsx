import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const VARIANTS = {
    success: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    danger: 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse',
    info: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    neutral: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
};

const Badge = ({ variant = 'neutral', children, className }) => {
    return (
        <span
            className={twMerge(
                'px-2 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm',
                VARIANTS[variant] || VARIANTS.neutral,
                className
            )}
        >
            {children}
        </span>
    );
};

export default Badge;
