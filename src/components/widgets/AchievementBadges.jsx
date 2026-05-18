import React, { useMemo, useEffect, useState } from 'react';
import { Award, Lock, Sparkles } from 'lucide-react';
import { ACHIEVEMENT_DEFINITIONS, TIER_COLORS, evaluateAchievements, getNewAchievements } from '../../utils/achievements';
import { useProblems } from '../../context/ProblemContext';
import { useAnalytics } from '../../hooks/useAnalytics';

const AchievementBadges = () => {
  const { problems, stats } = useProblems();
  const { currentStreak, uniqueTopics } = useAnalytics(problems);
  const [celebration, setCelebration] = useState(null);
  const [previouslyUnlocked, setPreviouslyUnlocked] = useState([]);

  const fullStats = useMemo(() => ({
    ...stats,
    currentStreak,
    uniqueTopics,
  }), [stats, currentStreak, uniqueTopics]);

  const unlockedAchievements = useMemo(() => evaluateAchievements(fullStats), [fullStats]);
  const unlockedIds = new Set(unlockedAchievements.map(a => a.id));

  // Detect new achievements for celebration
  useEffect(() => {
    const newOnes = getNewAchievements(fullStats, previouslyUnlocked);
    if (newOnes.length > 0) {
      setCelebration(newOnes[0]);
      setPreviouslyUnlocked(unlockedAchievements);
      const timer = setTimeout(() => setCelebration(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [fullStats]);

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden">
      {/* Celebration overlay */}
      {celebration && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="text-center animate-in zoom-in-75 duration-500">
            <div className="text-6xl mb-3 animate-bounce">{celebration.icon}</div>
            <h4 className="text-xl font-bold text-white mb-1">Achievement Unlocked!</h4>
            <p className="text-indigo-400 font-semibold">{celebration.title}</p>
            <p className="text-slate-500 text-sm mt-1">{celebration.description}</p>
            <div className="mt-3 flex justify-center">
              <Sparkles className="text-yellow-400 animate-pulse" size={20} />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-5 relative z-10">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <div className="p-2 bg-yellow-500/20 rounded-lg">
            <Award size={18} className="text-yellow-400" />
          </div>
          Achievements
        </h3>
        <span className="text-xs text-slate-500 font-medium">
          {unlockedAchievements.length}/{ACHIEVEMENT_DEFINITIONS.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-5 relative z-10">
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-yellow-500 to-amber-400 rounded-full transition-all duration-700"
            style={{ width: `${(unlockedAchievements.length / ACHIEVEMENT_DEFINITIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 relative z-10">
        {ACHIEVEMENT_DEFINITIONS.map((achievement) => {
          const isUnlocked = unlockedIds.has(achievement.id);
          const tierStyle = TIER_COLORS[achievement.tier];

          return (
            <div
              key={achievement.id}
              className={`relative flex flex-col items-center p-2.5 rounded-xl border transition-all duration-300 cursor-pointer group ${
                isUnlocked 
                  ? `${tierStyle.bg} ${tierStyle.border} hover:scale-105 shadow-lg ${tierStyle.glow}` 
                  : 'bg-slate-900/30 border-slate-800/50 opacity-40 hover:opacity-60'
              }`}
              title={`${achievement.title}: ${achievement.description}`}
            >
              <span className={`text-2xl mb-1 ${isUnlocked ? '' : 'grayscale'}`}>
                {isUnlocked ? achievement.icon : <Lock size={18} className="text-slate-600" />}
              </span>
              <span className={`text-[9px] font-semibold text-center leading-tight ${
                isUnlocked ? tierStyle.text : 'text-slate-600'
              }`}>
                {achievement.title}
              </span>
              
              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 w-40">
                <div className="bg-slate-900 border border-slate-700 rounded-lg p-2.5 shadow-xl text-center">
                  <p className="text-xs font-bold text-white">{achievement.title}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{achievement.description}</p>
                  <span className={`text-[9px] font-bold uppercase tracking-wider mt-1 inline-block ${tierStyle.text}`}>
                    {achievement.tier}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementBadges;
