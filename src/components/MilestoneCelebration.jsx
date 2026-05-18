import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Trophy, Star, PartyPopper, X } from 'lucide-react';

/**
 * MilestoneCelebration — Full-screen celebration overlay for milestones
 */
const MilestoneCelebration = ({ milestone, onDismiss }) => {
  if (!milestone) return null;

  const milestoneConfig = {
    10: { emoji: '🎉', title: 'Double Digits!', subtitle: 'You\'ve solved 10 problems!', color: 'from-emerald-500 to-teal-500' },
    25: { emoji: '🏅', title: 'Quarter Century!', subtitle: '25 problems crushed!', color: 'from-blue-500 to-indigo-500' },
    50: { emoji: '🔥', title: 'Half Century!', subtitle: '50 problems conquered!', color: 'from-amber-500 to-orange-500' },
    100: { emoji: '💯', title: 'CENTURION!', subtitle: '100 problems mastered!', color: 'from-indigo-500 to-purple-500' },
    200: { emoji: '🚀', title: 'UNSTOPPABLE!', subtitle: '200 problems demolished!', color: 'from-rose-500 to-pink-500' },
    500: { emoji: '👑', title: 'LEGENDARY!', subtitle: '500 problems — you\'re a legend!', color: 'from-yellow-400 to-amber-500' },
  };

  const config = milestoneConfig[milestone] || {
    emoji: '⭐',
    title: `${milestone} Problems!`,
    subtitle: `You've reached ${milestone} problems!`,
    color: 'from-indigo-500 to-purple-500',
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onDismiss} />
      
      {/* Confetti particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: ['#6366f1', '#f43f5e', '#fbbf24', '#34d399', '#3b82f6', '#a855f7'][i % 6],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center animate-celebration max-w-sm">
        <div className="text-8xl mb-6 animate-float">{config.emoji}</div>
        <h2 className={`text-4xl font-black bg-gradient-to-r ${config.color} bg-clip-text text-transparent mb-3`}>
          {config.title}
        </h2>
        <p className="text-slate-300 text-lg mb-8">{config.subtitle}</p>
        
        <div className="flex items-center justify-center gap-2 mb-6">
          {[Sparkles, Trophy, Star, PartyPopper].map((Icon, i) => (
            <Icon
              key={i}
              size={20}
              className="text-yellow-400 animate-pulse"
              style={{ animationDelay: `${i * 200}ms` }}
            />
          ))}
        </div>

        <button
          onClick={onDismiss}
          className="px-8 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 transition-all shadow-lg shadow-indigo-500/25 transform hover:-translate-y-0.5"
        >
          Keep Going! 🚀
        </button>
      </div>
    </div>
  );
};

export default MilestoneCelebration;
