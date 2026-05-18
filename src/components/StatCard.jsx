import React, { memo } from 'react';
import { useAnimatedCounter } from '../hooks/useUtilHooks';

const StatCard = ({ title, value, icon: Icon, colorClass, subtitle }) => {
  const animatedValue = useAnimatedCounter(value, 1000);

  return (
    <div className="relative overflow-hidden glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-indigo-500/10 hover:shadow-2xl group cursor-pointer border border-white/5">
      {/* Animated background glow */}
      <div className="absolute -right-8 -top-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
        <Icon size={120} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-xs font-semibold mb-2 tracking-widest uppercase">{title}</p>
          <h3 className="text-4xl font-bold text-slate-100 tracking-tight tabular-nums">{animatedValue}</h3>
          {subtitle && <p className="text-slate-500 text-xs mt-1.5">{subtitle}</p>}
        </div>
        <div className={`p-4 rounded-2xl shadow-inner ${colorClass} backdrop-blur-md transition-transform duration-300 group-hover:scale-110`}>
          <Icon size={28} />
        </div>
      </div>

      {/* Bottom accent line */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${colorClass} opacity-20 group-hover:opacity-50 transition-opacity`}></div>
    </div>
  );
};

export default memo(StatCard);
