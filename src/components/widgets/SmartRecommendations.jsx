import React, { useMemo } from 'react';
import { Brain, ArrowRight, TrendingUp, TrendingDown, Sparkles } from 'lucide-react';
import { getRecommendations, analyzeTopics } from '../../utils/recommendations';
import { useProblems } from '../../context/ProblemContext';

const SmartRecommendations = () => {
  const { problems } = useProblems();
  
  const recommendations = useMemo(() => getRecommendations(problems, 4), [problems]);
  const { mostPracticed, weakest, untouched } = useMemo(() => analyzeTopics(problems), [problems]);

  const diffColor = {
    'Easy': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'Medium': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Hard': 'text-rose-400 bg-rose-400/10 border-rose-400/20',
  };

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 -ml-16 -mt-16 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <div className="p-2 bg-violet-500/20 rounded-lg">
              <Brain size={18} className="text-violet-400" />
            </div>
            Smart Recommendations
          </h3>
          <span className="text-[10px] px-2 py-1 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full font-bold flex items-center gap-1">
            <Sparkles size={10} /> AI Powered
          </span>
        </div>

        {/* Topic Insights */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {mostPracticed && (
            <div className="bg-slate-900/50 border border-white/5 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp size={12} className="text-emerald-400" />
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Strongest</span>
              </div>
              <p className="text-sm font-bold text-emerald-400 truncate">{mostPracticed.name}</p>
              <p className="text-[10px] text-slate-600">{mostPracticed.count} solved</p>
            </div>
          )}
          {weakest && (
            <div className="bg-slate-900/50 border border-white/5 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingDown size={12} className="text-rose-400" />
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Weakest</span>
              </div>
              <p className="text-sm font-bold text-rose-400 truncate">{weakest.name}</p>
              <p className="text-[10px] text-slate-600">{weakest.count} solved</p>
            </div>
          )}
        </div>

        {/* Untouched Topics */}
        {untouched.length > 0 && (
          <div className="mb-5 bg-amber-500/5 border border-amber-500/10 rounded-xl p-3">
            <p className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider mb-1.5">Unexplored Topics</p>
            <div className="flex flex-wrap gap-1.5">
              {untouched.slice(0, 5).map(topic => (
                <span key={topic} className="text-[10px] px-2 py-0.5 bg-slate-800/80 text-slate-400 rounded-md border border-slate-700/50">
                  {topic}
                </span>
              ))}
              {untouched.length > 5 && (
                <span className="text-[10px] text-slate-600">+{untouched.length - 5} more</span>
              )}
            </div>
          </div>
        )}

        {/* Recommended Problems */}
        <div className="space-y-2">
          {recommendations.length === 0 ? (
            <div className="text-center py-6 text-slate-500 text-sm">
              Add some problems to get personalized recommendations!
            </div>
          ) : (
            recommendations.map((rec, idx) => (
              <a
                key={idx}
                href={rec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-slate-900/40 border border-white/5 rounded-xl p-3 hover:bg-slate-800/50 hover:border-violet-500/20 transition-all group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${diffColor[rec.difficulty] || ''}`}>
                      {rec.difficulty}
                    </span>
                    <span className="text-[10px] text-slate-600">{rec.topic}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-200 truncate group-hover:text-violet-300 transition-colors">{rec.name}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">{rec.reason}</p>
                </div>
                <ArrowRight size={14} className="text-slate-600 group-hover:text-violet-400 transition-colors ml-2 shrink-0" />
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartRecommendations;
