import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProblems } from '../context/ProblemContext';
import { useAnalytics } from '../hooks/useAnalytics';
import StatCard from '../components/StatCard';
import Modal from '../components/Modal';
import LazyWrapper from '../components/LazyWrapper';
import MilestoneCelebration from '../components/MilestoneCelebration';

// Widgets
import StreakWidget from '../components/widgets/StreakWidget';
import GoalProgress from '../components/widgets/GoalProgress';
import DailyChallenge from '../components/widgets/DailyChallenge';
import CalendarHeatmap from '../components/widgets/CalendarHeatmap';
import SmartRecommendations from '../components/widgets/SmartRecommendations';
import AchievementBadges from '../components/widgets/AchievementBadges';
import ContestWidget from '../components/widgets/ContestWidget';
import ProductivityInsights from '../components/widgets/ProductivityInsights';

// Charts
import DifficultyChart from '../components/charts/DifficultyChart';
import TopicChart from '../components/charts/TopicChart';
import ActivityChart from '../components/charts/ActivityChart';

// UI Components
import Card, { CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { 
  SkeletonCard, 
  SkeletonWidget, 
  SkeletonProblemRow 
} from '../components/ui/Skeleton';

import { 
  CheckCircle2, TrendingUp, Zap, Target, Trash2, Calendar, 
  Folder, Inbox, Edit2, AlertOctagon, Search, Filter, ArrowUpDown,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { format } from 'date-fns';

// Milestone thresholds
const MILESTONES = [10, 25, 50, 100, 200, 500];

const Dashboard = () => {
  const navigate = useNavigate();
  const { problems, stats, deleteProblem, clearAllProblems, isSyncing, targetGoal, goals, updateGoals } = useProblems();
  const [isLoading, setIsLoading] = useState(true);
  
  // Full analytics
  const analytics = useAnalytics(problems, targetGoal);
  const { 
    difficultyData, topicData, activityData, 
    currentStreak, longestStreak, missedDays, lastActiveDate,
    progressPercentage, heatmapData,
    solvedToday, solvedThisWeek, solvedThisMonth,
    mostPracticed, weakestTopic, uniqueTopics,
    daysActive, avgPerDay, weeklyTrend
  } = analytics;
  
  // Filters and Sorting state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [showWidgets, setShowWidgets] = useState(true);
  
  // Modal states
  const [deleteId, setDeleteId] = useState(null);
  const [showClearModal, setShowClearModal] = useState(false);

  // Milestone celebration
  const [celebrationMilestone, setCelebrationMilestone] = useState(null);
  const prevTotalRef = useRef(stats.total);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Detect milestones
  useEffect(() => {
    const prevTotal = prevTotalRef.current;
    const currentTotal = stats.total;

    if (currentTotal > prevTotal) {
      for (const milestone of MILESTONES) {
        if (prevTotal < milestone && currentTotal >= milestone) {
          setCelebrationMilestone(milestone);
          break;
        }
      }
    }
    prevTotalRef.current = currentTotal;
  }, [stats.total]);

  // Filter and Sort problems (memoized)
  const filteredProblems = useMemo(() => {
    let result = problems;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(term) || 
        (p.topic && p.topic.toLowerCase().includes(term))
      );
    }
    
    if (filterDifficulty !== 'All') {
      result = result.filter(p => p.difficulty === filterDifficulty);
    }

    result = [...result].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      
      if (sortBy === 'latest') return dateB - dateA;
      if (sortBy === 'oldest') return dateA - dateB;
      if (sortBy === 'difficulty') {
        const order = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
        return order[a.difficulty] - order[b.difficulty];
      }
      return 0;
    });

    return result;
  }, [problems, searchTerm, filterDifficulty, sortBy]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Milestone Celebration Overlay */}
      <MilestoneCelebration 
        milestone={celebrationMilestone} 
        onDismiss={() => setCelebrationMilestone(null)} 
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
            Dashboard
          </h1>
          <p className="text-slate-400 text-lg flex items-center gap-2">
            Track your LeetCode progress and statistics.
            {isSyncing && <span className="text-indigo-400 text-sm animate-pulse flex items-center">Syncing...</span>}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setShowWidgets(!showWidgets)}
            variant="secondary"
            size="sm"
            icon={showWidgets ? ChevronUp : ChevronDown}
          >
            {showWidgets ? 'Collapse' : 'Expand'} Widgets
          </Button>
          {problems.length > 0 && !isLoading && (
            <Button
              onClick={() => setShowClearModal(true)}
              variant="danger"
              size="sm"
              icon={AlertOctagon}
            >
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards with stagger animation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 stagger-children">
        {isLoading ? (
          <><SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard /></>
        ) : (
          <>
            <StatCard title="Total Solved" value={stats.total} icon={Target} colorClass="bg-indigo-500/10 text-indigo-400" />
            <StatCard title="Easy" value={stats.easy} icon={CheckCircle2} colorClass="bg-emerald-500/10 text-emerald-400" />
            <StatCard title="Medium" value={stats.medium} icon={TrendingUp} colorClass="bg-amber-500/10 text-amber-400" />
            <StatCard title="Hard" value={stats.hard} icon={Zap} colorClass="bg-rose-500/10 text-rose-400" />
          </>
        )}
      </div>

      {/* Widgets Row — Streak + Goal + Daily Challenge */}
      {showWidgets && !isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
          <StreakWidget 
            streak={currentStreak} 
            longestStreak={longestStreak} 
            missedDays={missedDays}
            lastActiveDate={lastActiveDate}
          />
          <GoalProgress 
            current={stats.total} 
            total={targetGoal} 
            percentage={progressPercentage}
            solvedToday={solvedToday}
            solvedThisWeek={solvedThisWeek}
            solvedThisMonth={solvedThisMonth}
            goals={goals}
            onUpdateGoals={updateGoals}
          />
          <DailyChallenge />
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Problem List & Filters */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filters Bar */}
          <div className="glass-card rounded-2xl p-4 border-white/5 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Input
                placeholder="Search problems or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                id="dashboard-search"
              />
            </div>
            <div className="flex gap-3">
              <Select
                value={filterDifficulty}
                onChange={(e) => setFilterDifficulty(e.target.value)}
                id="filter-difficulty"
                wrapperClassName="w-32"
              >
                <option value="All">All Diff</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </Select>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                id="sort-by"
                wrapperClassName="w-32"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
                <option value="difficulty">Difficulty</option>
              </Select>
            </div>
          </div>

          {/* Problem List */}
          <Card hoverGlow>
            <CardHeader divider>
              <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <Folder size={18} className="text-indigo-400" />
                </div>
                Recent Problems
                <span className="text-sm font-medium text-slate-500 ml-1">({filteredProblems.length})</span>
              </h3>
            </CardHeader>
            
            <div className="w-full">
              {isLoading ? (
                <div className="divide-y divide-white/5">
                  <SkeletonProblemRow />
                  <SkeletonProblemRow />
                  <SkeletonProblemRow />
                </div>
              ) : filteredProblems.length > 0 ? (
                <div className="divide-y divide-white/5 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {filteredProblems.map((problem, idx) => (
                    <div 
                      key={problem.id} 
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-5 hover:bg-slate-800/40 transition-all duration-200 group"
                      style={{ animationDelay: `${idx * 20}ms` }}
                    >
                      <div className="flex flex-col gap-1.5 mb-4 sm:mb-0">
                        <span className="font-semibold text-slate-100 text-lg group-hover:text-indigo-300 transition-colors">{problem.name}</span>
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="flex items-center gap-1.5"><Calendar size={14} /> {format(new Date(problem.date), 'MMM dd, yyyy')}</span>
                          <span className="hidden sm:inline text-slate-700">•</span>
                          <Badge variant="slate" size="sm">{problem.topic}</Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                        <Badge variant={problem.difficulty.toLowerCase()}>
                          {problem.difficulty}
                        </Badge>
                        
                        <div className="flex items-center gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={Edit2}
                            onClick={() => navigate(`/edit/${problem.id}`)}
                            className="text-slate-500 hover:!text-indigo-400 p-2"
                            title="Edit problem"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={Trash2}
                            onClick={() => setDeleteId(problem.id)}
                            className="text-slate-500 hover:!text-rose-400 p-2"
                            title="Delete problem"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No problems found"
                  description="Adjust your filters or add a new problem to get started tracking."
                  icon={Inbox}
                />
              )}
            </div>
          </Card>
        </div>

        {/* Right Column: Analytics & Widgets */}
        <div className="space-y-6">
          {/* Smart Recommendations */}
          <LazyWrapper>
            <SmartRecommendations />
          </LazyWrapper>

          {/* Charts */}
          <LazyWrapper>
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Difficulty Breakdown</h3>
              <DifficultyChart data={difficultyData} />
            </Card>
          </LazyWrapper>

          <LazyWrapper>
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Top Topics</h3>
              <TopicChart data={topicData} />
            </Card>
          </LazyWrapper>

          <LazyWrapper>
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-2">Weekly Activity</h3>
              <ActivityChart data={activityData} />
            </Card>
          </LazyWrapper>
        </div>
      </div>

      {/* Full-Width Widgets Section (below the fold) */}
      {showWidgets && !isLoading && (
        <div className="space-y-6">
          {/* Calendar Heatmap */}
          <LazyWrapper>
            <CalendarHeatmap heatmapData={heatmapData} />
          </LazyWrapper>

          {/* Achievement Badges + Contest */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LazyWrapper>
              <AchievementBadges />
            </LazyWrapper>
            <LazyWrapper>
              <ContestWidget />
            </LazyWrapper>
          </div>

          {/* Productivity Insights */}
          <LazyWrapper>
            <ProductivityInsights
              solvedToday={solvedToday}
              avgPerDay={avgPerDay}
              daysActive={daysActive}
              weeklyTrend={weeklyTrend}
              totalProblems={stats.total}
            />
          </LazyWrapper>
        </div>
      )}

      {/* Modals */}
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) { deleteProblem(deleteId); setDeleteId(null); } }}
        title="Delete Problem"
        message="Are you sure you want to delete this problem? This action cannot be undone."
      />
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={() => { clearAllProblems(); setShowClearModal(false); }}
        title="Clear All Problems"
        message="Are you sure you want to clear all your saved problems? Your entire progress will be lost."
        confirmText="Clear All"
      />
    </div>
  );
};

export default Dashboard;
