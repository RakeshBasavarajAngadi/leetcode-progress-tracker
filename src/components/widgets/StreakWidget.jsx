import React from 'react';
import { Flame, Calendar as CalendarIcon, Trophy, AlertTriangle } from 'lucide-react';
import { useAnimatedCounter } from '../../hooks/useUtilHooks';

const StreakWidget = ({ streak, longestStreak = 0, missedDays = 0, lastActiveDate }) => {
  const animatedStreak = useAnimatedCounter(streak, 800);
  const animatedLongest = useAnimatedCounter(longestStreak, 1000);

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl transition-all group-hover:bg-orange-500/20"></div>
      
      <div className="flex items-start justify-between relative z-10">
        <div>
          <h3 className="text-slate-200 font-bold flex items-center gap-2">
            <Flame size={18} className="text-orange-400" /> Coding Streak
          </h3>
          <p className="text-slate-500 text-xs mt-1">Keep the momentum going!</p>
        </div>
        <div className="p-2.5 bg-orange-500/10 rounded-xl">
          <CalendarIcon size={20} className="text-orange-400" />
        </div>
      </div>

      <div className="relative z-10 mt-5 space-y-4">
        {/* Current Streak */}
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400 tabular-nums">
            {animatedStreak}
          </span>
          <span className="text-slate-400 font-medium">Day Streak</span>
        </div>

        {/* Status Message */}
        {streak === 0 && missedDays > 0 ? (
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
            <AlertTriangle size={14} className="text-amber-400 shrink-0" />
            <p className="text-amber-400 text-xs font-medium">
              You missed {missedDays} day{missedDays > 1 ? 's' : ''}! Solve a problem to restart your streak.
            </p>
          </div>
        ) : streak === 0 ? (
          <p className="text-slate-500 text-sm font-medium">Solve a problem today to start!</p>
        ) : streak >= 7 ? (
          <p className="text-emerald-400 text-sm font-medium flex items-center gap-1.5">
            <Flame size={14} /> You&apos;re on fire! 🔥
          </p>
        ) : (
          <p className="text-emerald-400 text-sm font-medium flex items-center gap-1.5">
            <Flame size={14} /> Keep going!
          </p>
        )}

        {/* Longest Streak */}
        <div className="flex items-center justify-between bg-slate-900/50 rounded-xl px-4 py-3 border border-white/5">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-yellow-400" />
            <span className="text-xs text-slate-400 font-medium">Longest Streak</span>
          </div>
          <span className="text-sm font-bold text-yellow-400 tabular-nums">{animatedLongest} days</span>
        </div>

        {/* Streak milestones bar */}
        <div className="relative">
          <div className="flex justify-between text-[10px] text-slate-600 mb-1 tabular-nums">
            <span>0</span>
            <span>7</span>
            <span>30</span>
            <span>100</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full transition-all duration-1000"
              style={{ width: `${Math.min(100, (streak / 100) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreakWidget;
