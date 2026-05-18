import React, { useMemo } from 'react';
import { Target, ArrowRight } from 'lucide-react';
import { getDailyChallenge } from '../../utils/recommendations';
import { useProblems } from '../../context/ProblemContext';

const DailyChallenge = () => {
  const { problems } = useProblems();
  
  const challenge = useMemo(() => getDailyChallenge(problems), [problems]);

  const difficultyColor = {
    'Easy': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'Medium': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Hard': 'text-rose-400 bg-rose-400/10 border-rose-400/20',
  };

  const btnColor = {
    'Easy': 'bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/20',
    'Medium': 'bg-amber-500 hover:bg-amber-400 shadow-amber-500/20',
    'Hard': 'bg-rose-500 hover:bg-rose-400 shadow-rose-500/20',
  };

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl transition-all group-hover:bg-emerald-500/20"></div>
      
      <div className="flex items-start justify-between relative z-10 mb-6">
        <div>
          <h3 className="text-slate-200 font-bold flex items-center gap-2">
            <Target size={18} className="text-emerald-400" /> Daily Challenge
          </h3>
          <p className="text-slate-500 text-xs mt-1">Recommended problem for today</p>
        </div>
      </div>

      <div className="relative z-10 bg-slate-900/50 border border-white/5 rounded-2xl p-4 transition-all hover:bg-slate-800/50">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded border ${difficultyColor[challenge.difficulty] || 'text-slate-400 bg-slate-400/10 border-slate-400/20'}`}>
            {challenge.difficulty}
          </span>
          <span className="text-xs text-slate-500 font-medium">{challenge.topic}</span>
        </div>
        <h4 className="text-white font-semibold mb-1">{challenge.name}</h4>
        <p className="text-slate-500 text-[11px] mb-3">{challenge.reason}</p>
        <a 
          href={challenge.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-slate-950 font-bold text-sm transition-all shadow-lg ${btnColor[challenge.difficulty] || 'bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/20'}`}
        >
          Solve Now <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
};

export default DailyChallenge;
