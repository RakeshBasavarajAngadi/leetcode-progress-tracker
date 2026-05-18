// Achievement definitions and evaluation engine
export const ACHIEVEMENT_DEFINITIONS = [
  // ─── Problem Count Milestones ──────────────
  { id: 'first_blood', title: 'First Blood', description: 'Solve your first problem', icon: '🎯', condition: (stats) => stats.total >= 1, tier: 'bronze' },
  { id: 'ten_down', title: 'Getting Started', description: 'Solve 10 problems', icon: '🔟', condition: (stats) => stats.total >= 10, tier: 'bronze' },
  { id: 'quarter_century', title: 'Quarter Century', description: 'Solve 25 problems', icon: '🥈', condition: (stats) => stats.total >= 25, tier: 'silver' },
  { id: 'half_century', title: 'Half Century', description: 'Solve 50 problems', icon: '🏅', condition: (stats) => stats.total >= 50, tier: 'silver' },
  { id: 'centurion', title: 'Centurion', description: 'Solve 100 problems', icon: '💯', condition: (stats) => stats.total >= 100, tier: 'gold' },
  { id: 'two_hundred', title: 'Unstoppable', description: 'Solve 200 problems', icon: '🚀', condition: (stats) => stats.total >= 200, tier: 'gold' },
  { id: 'five_hundred', title: 'Legendary', description: 'Solve 500 problems', icon: '👑', condition: (stats) => stats.total >= 500, tier: 'platinum' },

  // ─── Difficulty Achievements ───────────────
  { id: 'easy_10', title: 'Easy Peasy', description: 'Solve 10 Easy problems', icon: '🟢', condition: (stats) => stats.easy >= 10, tier: 'bronze' },
  { id: 'medium_10', title: 'Medium Rare', description: 'Solve 10 Medium problems', icon: '🟡', condition: (stats) => stats.medium >= 10, tier: 'silver' },
  { id: 'hard_5', title: 'Hardened', description: 'Solve 5 Hard problems', icon: '🔴', condition: (stats) => stats.hard >= 5, tier: 'silver' },
  { id: 'hard_20', title: 'Beast Mode', description: 'Solve 20 Hard problems', icon: '🐉', condition: (stats) => stats.hard >= 20, tier: 'gold' },
  { id: 'hard_50', title: 'Dragon Slayer', description: 'Solve 50 Hard problems', icon: '⚔️', condition: (stats) => stats.hard >= 50, tier: 'platinum' },

  // ─── Streak Achievements ───────────────────
  { id: 'streak_3', title: 'Hat Trick', description: '3-day coding streak', icon: '🔥', condition: (stats) => stats.currentStreak >= 3, tier: 'bronze' },
  { id: 'streak_7', title: 'Week Warrior', description: '7-day coding streak', icon: '⚡', condition: (stats) => stats.currentStreak >= 7, tier: 'silver' },
  { id: 'streak_30', title: 'Month of Code', description: '30-day coding streak', icon: '🌟', condition: (stats) => stats.currentStreak >= 30, tier: 'gold' },
  { id: 'streak_100', title: 'Consistency King', description: '100-day streak', icon: '💎', condition: (stats) => stats.currentStreak >= 100, tier: 'platinum' },

  // ─── Topic Diversity ───────────────────────
  { id: 'topics_5', title: 'Explorer', description: 'Practice 5 different topics', icon: '🗺️', condition: (stats) => stats.uniqueTopics >= 5, tier: 'bronze' },
  { id: 'topics_10', title: 'Well Rounded', description: 'Practice 10 different topics', icon: '🎡', condition: (stats) => stats.uniqueTopics >= 10, tier: 'silver' },
  { id: 'topics_15', title: 'Polymath', description: 'Practice 15 different topics', icon: '🧠', condition: (stats) => stats.uniqueTopics >= 15, tier: 'gold' },
];

export const TIER_COLORS = {
  bronze: { bg: 'bg-amber-900/20', border: 'border-amber-700/30', text: 'text-amber-400', glow: 'shadow-amber-500/10' },
  silver: { bg: 'bg-slate-400/10', border: 'border-slate-400/30', text: 'text-slate-300', glow: 'shadow-slate-400/10' },
  gold: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', glow: 'shadow-yellow-500/10' },
  platinum: { bg: 'bg-cyan-400/10', border: 'border-cyan-400/30', text: 'text-cyan-300', glow: 'shadow-cyan-400/10' },
};

export const evaluateAchievements = (stats) => {
  return ACHIEVEMENT_DEFINITIONS
    .filter(a => a.condition(stats))
    .map(a => ({ ...a, unlockedAt: new Date().toISOString() }));
};

export const getNewAchievements = (stats, previouslyUnlocked = []) => {
  const allUnlocked = evaluateAchievements(stats);
  const prevIds = new Set(previouslyUnlocked.map(a => a.id));
  return allUnlocked.filter(a => !prevIds.has(a.id));
};
