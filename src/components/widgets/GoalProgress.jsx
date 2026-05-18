import React, { useState } from 'react';
import { Target, Trophy, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { useAnimatedCounter } from '../../hooks/useUtilHooks';

const GoalProgress = ({ current, total, percentage, solvedToday = 0, solvedThisWeek = 0, solvedThisMonth = 0, goals = {}, onUpdateGoals }) => {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [localGoals, setLocalGoals] = useState({
    daily: goals?.daily || 1,
    weekly: goals?.weekly || 5,
    monthly: goals?.monthly || 20
  });
  const animatedPct = useAnimatedCounter(percentage, 1500);

  React.useEffect(() => {
    if (goals) {
      setLocalGoals({
        daily: goals.daily || 1,
        weekly: goals.weekly || 5,
        monthly: goals.monthly || 20
      });
    }
  }, [goals]);

  const goalItems = [
    { label: 'Daily', current: solvedToday, target: goals?.daily || 1, key: 'daily', color: 'text-emerald-400', bg: 'bg-emerald-400' },
    { label: 'Weekly', current: solvedThisWeek, target: goals?.weekly || 5, key: 'weekly', color: 'text-blue-400', bg: 'bg-blue-400' },
    { label: 'Monthly', current: solvedThisMonth, target: goals?.monthly || 20, key: 'monthly', color: 'text-purple-400', bg: 'bg-purple-400' },
  ];

  const handleSaveGoals = () => {
    if (onUpdateGoals) onUpdateGoals(localGoals);
    setEditing(false);
  };

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl transition-all group-hover:bg-indigo-500/20"></div>
      
      <div className="flex items-start justify-between mb-5 relative z-10">
        <div>
          <h3 className="text-slate-200 font-bold flex items-center gap-2">
            <Target size={18} className="text-indigo-400" /> Goal Progress
          </h3>
          <p className="text-slate-500 text-xs mt-1">First {total} problems milestone</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-2.5 bg-indigo-500/10 rounded-xl">
            <Trophy size={20} className="text-indigo-400" />
          </div>
        </div>
      </div>

      {/* Main circular progress */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
            <circle 
              cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent"
              strokeDasharray={351.85} 
              strokeDashoffset={351.85 - (351.85 * percentage) / 100}
              strokeLinecap="round"
              className="text-indigo-500 transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-bold text-white tabular-nums">{animatedPct}%</span>
          </div>
        </div>
        
        <p className="text-slate-400 text-sm mt-4 font-medium">
          <span className="text-indigo-400 font-bold">{current}</span> / {total} Completed
        </p>
      </div>

      {/* Expandable Goal Section */}
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors py-2 border-t border-white/5"
      >
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {expanded ? 'Hide Goals' : 'Daily / Weekly / Monthly Goals'}
      </button>

      {expanded && (
        <div className="mt-3 space-y-4 relative z-10 animate-in fade-in slide-in-from-top-2 duration-300">
          {goalItems.map(item => {
            const pct = Math.min(100, Math.round((item.current / item.target) * 100));
            return (
              <div key={item.key}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-semibold ${item.color}`}>{item.label}</span>
                  {editing ? (
                    <input
                      type="number"
                      min="1"
                      value={localGoals[item.key] || item.target}
                      onChange={(e) => setLocalGoals(prev => ({ ...prev, [item.key]: parseInt(e.target.value) || 1 }))}
                      className="w-16 bg-slate-800 border border-slate-700 text-white text-xs rounded-lg px-2 py-1 text-right focus:outline-none focus:border-indigo-500/50"
                    />
                  ) : (
                    <span className="text-xs text-slate-400 tabular-nums">
                      {item.current}/{item.target} <span className="text-slate-600">({pct}%)</span>
                    </span>
                  )}
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.bg} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${pct}%`, opacity: pct >= 100 ? 1 : 0.7 }}
                  />
                </div>
                {pct >= 100 && (
                  <p className="text-emerald-400 text-[10px] mt-1 flex items-center gap-1 font-medium">
                    <Check size={10} /> Goal reached!
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex justify-end gap-2 pt-2">
            {editing ? (
              <>
                <button onClick={() => setEditing(false)} className="text-xs text-slate-500 hover:text-slate-300 px-3 py-1.5 rounded-lg transition-colors">
                  Cancel
                </button>
                <button onClick={handleSaveGoals} className="text-xs text-white bg-indigo-500 hover:bg-indigo-400 px-3 py-1.5 rounded-lg font-semibold transition-colors">
                  Save
                </button>
              </>
            ) : (
              <button onClick={() => { setLocalGoals(goals); setEditing(true); }} className="text-xs text-indigo-400 hover:text-indigo-300 px-3 py-1.5 rounded-lg border border-indigo-500/20 hover:bg-indigo-500/10 transition-all font-medium">
                Edit Goals
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalProgress;
