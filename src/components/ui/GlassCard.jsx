import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const GlassCard = ({ children, className, hoverEffect = false, ...props }) => {
    return (
        <div
            className={twMerge(
                'glass-card text-white relative overflow-hidden',
                hoverEffect && 'hover:bg-white/10 hover:border-white/20 hover:scale-[1.01]',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default GlassCard;
