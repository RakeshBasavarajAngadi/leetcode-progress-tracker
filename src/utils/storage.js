export const STORAGE_KEY = 'leetcode-problems';
const GOALS_KEY = 'leetcode-goals';
const STREAKS_KEY = 'leetcode-streaks';
const REVISION_KEY = 'leetcode-revisions';
const CONTESTS_KEY = 'leetcode-contests';
const ACHIEVEMENTS_KEY = 'leetcode-achievements';

// ─── Problem Storage ──────────────────────────
export const getStoredProblems = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error reading from local storage:', error);
    return [];
  }
};

export const saveProblemsToStorage = (problems) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
  } catch (error) {
    console.error('Error saving to local storage:', error);
  }
};

export const clearStoredProblems = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing local storage:', error);
  }
};

// ─── Goals Storage ────────────────────────────
export const getStoredGoals = () => {
  try {
    const saved = localStorage.getItem(GOALS_KEY);
    return saved ? JSON.parse(saved) : { daily: 3, weekly: 15, monthly: 50 };
  } catch {
    return { daily: 3, weekly: 15, monthly: 50 };
  }
};

export const saveGoalsToStorage = (goals) => {
  try {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  } catch (error) {
    console.error('Error saving goals:', error);
  }
};

// ─── Revision Storage ─────────────────────────
export const getStoredRevisions = () => {
  try {
    const saved = localStorage.getItem(REVISION_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const saveRevisionsToStorage = (revisions) => {
  try {
    localStorage.setItem(REVISION_KEY, JSON.stringify(revisions));
  } catch (error) {
    console.error('Error saving revisions:', error);
  }
};

// ─── Contest Storage ──────────────────────────
export const getStoredContests = () => {
  try {
    const saved = localStorage.getItem(CONTESTS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const saveContestsToStorage = (contests) => {
  try {
    localStorage.setItem(CONTESTS_KEY, JSON.stringify(contests));
  } catch (error) {
    console.error('Error saving contests:', error);
  }
};

// ─── Achievements Storage ─────────────────────
export const getStoredAchievements = () => {
  try {
    const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const saveAchievementsToStorage = (achievements) => {
  try {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  } catch (error) {
    console.error('Error saving achievements:', error);
  }
};
