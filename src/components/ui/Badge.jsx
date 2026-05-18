import React from 'react';

/**
 * Premium SaaS Tag Badge Component
 * Formats categories, difficulty states, and coding tiers.
 */
const Badge = ({
  children,
  variant = 'slate',
  size = 'md',
  className = '',
  icon: Icon = null,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 font-bold uppercase tracking-wider rounded-full border shadow-sm shrink-0';
  
  const variants = {
    // Difficulty
    easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20 shadow-emerald-500/5',
    medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20 shadow-amber-500/5',
    hard: 'text-rose-400 bg-rose-400/10 border-rose-400/20 shadow-rose-500/5',
    
    // Tiers
    bronze: 'text-amber-400 bg-amber-900/20 border-amber-700/30 shadow-amber-500/5',
    silver: 'text-slate-350 bg-slate-400/10 border-slate-400/30 shadow-slate-400/5',
    gold: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30 shadow-yellow-500/5',
    platinum: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/30 shadow-cyan-400/5',
    
    // Default/Generic
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20 shadow-indigo-500/5',
    slate: 'text-slate-350 bg-slate-800/80 border-slate-700/50 shadow-slate-900/5',
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-[8px]',
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-3.5 py-1 text-xs',
  };

  return (
    <span
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {Icon && <Icon size={size === 'xs' ? 8 : size === 'sm' ? 10 : 12} className="shrink-0" />}
      {children}
    </span>
  );
};

export default Badge;
