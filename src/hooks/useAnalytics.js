import { useMemo } from 'react';
import { format, subDays, isSameDay, parseISO, isToday, isYesterday, differenceInDays, startOfWeek, startOfMonth, subMonths } from 'date-fns';

export const useAnalytics = (problems, targetGoal = 100) => {
  const analytics = useMemo(() => {
    // 1. Difficulty Data
    const easyCount = problems.filter(p => p.difficulty === 'Easy').length;
    const mediumCount = problems.filter(p => p.difficulty === 'Medium').length;
    const hardCount = problems.filter(p => p.difficulty === 'Hard').length;
    
    const difficultyData = [
      { name: 'Easy', value: easyCount, color: '#34d399' },
      { name: 'Medium', value: mediumCount, color: '#fbbf24' },
      { name: 'Hard', value: hardCount, color: '#f43f5e' }
    ].filter(d => d.value > 0);

    // 2. Topic Data
    const topicMap = {};
    problems.forEach(p => {
      const topic = p.topic || 'Uncategorized';
      topicMap[topic] = (topicMap[topic] || 0) + 1;
    });
    
    const topicData = Object.entries(topicMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5); // Top 5 topics

    // 3. Activity Chart (Last 7 days)
    const activityData = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const count = problems.filter(p => isSameDay(parseISO(p.date), date)).length;
      activityData.push({
        day: format(date, 'EEE'),
        fullDate: format(date, 'MMM dd'),
        count
      });
    }

    // 4. Streak Calculation (current + longest + missed days warning)
    let currentStreak = 0;
    let longestStreak = 0;
    let lastActiveDate = null;
    let missedDays = 0;

    const sortedDates = [...new Set(problems.map(p => p.date))].sort((a, b) => new Date(b) - new Date(a));
    
    if (sortedDates.length > 0) {
      lastActiveDate = sortedDates[0];
      let checkDate = new Date();

      // If no activity today, check yesterday
      if (!sortedDates.some(d => isToday(parseISO(d)))) {
        if (sortedDates.some(d => isYesterday(parseISO(d)))) {
          checkDate = subDays(new Date(), 1);
        } else {
          currentStreak = 0;
          checkDate = null;
          missedDays = differenceInDays(new Date(), parseISO(sortedDates[0]));
        }
      }

      if (checkDate) {
        currentStreak = 1;
        let prevDateStr = format(checkDate, 'yyyy-MM-dd');
        for (let i = 0; i < sortedDates.length; i++) {
          if (sortedDates[i] === prevDateStr) continue;
          
          const diff = differenceInDays(parseISO(prevDateStr), parseISO(sortedDates[i]));
          if (diff === 1) {
            currentStreak++;
            prevDateStr = sortedDates[i];
          } else if (diff > 1) {
            break;
          }
        }
      }

      // Calculate longest streak from all dates
      const allDatesAsc = [...new Set(problems.map(p => p.date))].sort((a, b) => new Date(a) - new Date(b));
      let tempStreak = 1;
      longestStreak = 1;
      for (let i = 1; i < allDatesAsc.length; i++) {
        const diff = differenceInDays(parseISO(allDatesAsc[i]), parseISO(allDatesAsc[i - 1]));
        if (diff === 1) {
          tempStreak++;
          longestStreak = Math.max(longestStreak, tempStreak);
        } else if (diff > 1) {
          tempStreak = 1;
        }
      }
      longestStreak = Math.max(longestStreak, currentStreak);
    }

    // 5. Goal Progress
    const progressPercentage = Math.min(100, Math.round((problems.length / targetGoal) * 100));

    // 6. Calendar Heatmap Data (last 6 months)
    const heatmapData = {};
    const sixMonthsAgo = subMonths(new Date(), 6);
    problems.forEach(p => {
      const dateStr = p.date;
      if (new Date(dateStr) >= sixMonthsAgo) {
        heatmapData[dateStr] = (heatmapData[dateStr] || 0) + 1;
      }
    });

    // 7. Daily/Weekly/Monthly solve counts (for goal tracking)
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
    const monthStart = startOfMonth(new Date());
    
    const solvedToday = problems.filter(p => p.date === todayStr).length;
    const solvedThisWeek = problems.filter(p => new Date(p.date) >= weekStart).length;
    const solvedThisMonth = problems.filter(p => new Date(p.date) >= monthStart).length;

    // 8. Topic strength analysis
    const topicSorted = Object.entries(topicMap).sort((a, b) => b[1] - a[1]);
    const mostPracticed = topicSorted[0] ? { name: topicSorted[0][0], count: topicSorted[0][1] } : null;
    const weakestTopic = topicSorted.length > 1 
      ? { name: topicSorted[topicSorted.length - 1][0], count: topicSorted[topicSorted.length - 1][1] } 
      : null;
    const uniqueTopics = Object.keys(topicMap).length;

    // 9. Productivity insights
    const daysActive = sortedDates.length;
    const avgPerDay = daysActive > 0 ? (problems.length / daysActive).toFixed(1) : 0;
    
    // Problems per week over last 4 weeks
    const weeklyTrend = [];
    for (let i = 3; i >= 0; i--) {
      const wStart = subDays(new Date(), i * 7 + 6);
      const wEnd = subDays(new Date(), i * 7);
      const count = problems.filter(p => {
        const d = new Date(p.date);
        return d >= wStart && d <= wEnd;
      }).length;
      weeklyTrend.push({ week: `W${4 - i}`, count });
    }

    // 10. Difficulty trend over weeks (for advanced analytics)
    const difficultyTrend = [];
    for (let i = 3; i >= 0; i--) {
      const wStart = subDays(new Date(), i * 7 + 6);
      const wEnd = subDays(new Date(), i * 7);
      const weekProblems = problems.filter(p => {
        const d = new Date(p.date);
        return d >= wStart && d <= wEnd;
      });
      difficultyTrend.push({
        week: `W${4 - i}`,
        easy: weekProblems.filter(p => p.difficulty === 'Easy').length,
        medium: weekProblems.filter(p => p.difficulty === 'Medium').length,
        hard: weekProblems.filter(p => p.difficulty === 'Hard').length,
      });
    }

    return {
      difficultyData,
      topicData,
      activityData,
      currentStreak,
      longestStreak,
      lastActiveDate,
      missedDays,
      progressPercentage,
      targetGoal,
      heatmapData,
      solvedToday,
      solvedThisWeek,
      solvedThisMonth,
      mostPracticed,
      weakestTopic,
      uniqueTopics,
      daysActive,
      avgPerDay,
      weeklyTrend,
      difficultyTrend,
    };
  }, [problems, targetGoal]);

  return analytics;
};
