import React, { useState, useMemo } from 'react';
import { useProblems } from '../context/ProblemContext';
import { useAnalytics } from '../hooks/useAnalytics';
import toast from 'react-hot-toast';
import { 
  BarChart3, Award, Trophy, Sparkles, Printer, Share2, 
  Download, Globe, Zap, CheckCircle2, ChevronRight, BookOpen, Star
} from 'lucide-react';
import CalendarHeatmap from '../components/widgets/CalendarHeatmap';
import AchievementBadges from '../components/widgets/AchievementBadges';
import ProductivityInsights from '../components/widgets/ProductivityInsights';
import DifficultyChart from '../components/charts/DifficultyChart';
import TopicChart from '../components/charts/TopicChart';
import ActivityChart from '../components/charts/ActivityChart';
import AIStudyAssistant from '../components/widgets/AIStudyAssistant';
import LazyWrapper from '../components/LazyWrapper';
import Card, { CardContent, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const Analytics = () => {
  const { problems, stats, targetGoal } = useProblems();
  const analytics = useAnalytics(problems, targetGoal);
  const [activeSubTab, setActiveSubTab] = useState('mastery');

  // 1. Calculate Topic Mastery dynamically based on Easy/Medium/Hard weights
  const topicMastery = useMemo(() => {
    const topicsMap = {};
    problems.forEach(p => {
      if (!topicsMap[p.topic]) {
        topicsMap[p.topic] = { total: 0, easy: 0, medium: 0, hard: 0 };
      }
      topicsMap[p.topic].total += 1;
      if (p.difficulty === 'Easy') topicsMap[p.topic].easy += 1;
      if (p.difficulty === 'Medium') topicsMap[p.topic].medium += 1;
      if (p.difficulty === 'Hard') topicsMap[p.topic].hard += 1;
    });

    return Object.entries(topicsMap).map(([name, counts]) => {
      // Custom weighted mastery calculation: Easy (10pts), Medium (20pts), Hard (35pts)
      // Target threshold of 90 points for complete mastery of a single topic
      const weightedScore = (counts.easy * 10) + (counts.medium * 20) + (counts.hard * 35);
      const percentage = Math.min(100, Math.round((weightedScore / 90) * 100));
      
      let level = "Initiate";
      let color = "text-slate-400 bg-slate-500/10";
      if (percentage >= 85) {
        level = "Grandmaster";
        color = "text-purple-400 bg-purple-500/10 border-purple-500/20";
      } else if (percentage >= 60) {
        level = "Expert";
        color = "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
      } else if (percentage >= 30) {
        level = "Competent";
        color = "text-amber-400 bg-amber-500/10 border-amber-500/20";
      }

      return {
        name,
        percentage,
        level,
        color,
        counts
      };
    }).sort((a, b) => b.percentage - a.percentage);
  }, [problems]);

  // Mock global leaderboard members for gamification layout
  const leaderboardMock = [
    { rank: 1, name: 'Alex Rivera', solves: 482, streak: 82, badge: 'Grandmaster', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=80', tier: 'purple' },
    { rank: 2, name: 'Chen Wei', solves: 395, streak: 45, badge: 'Expert', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80', tier: 'indigo' },
    { rank: 3, name: 'Sophia Martinez', solves: 310, streak: 28, badge: 'Expert', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80', tier: 'indigo' },
    { rank: 4, name: 'You', solves: stats.total, streak: analytics.currentStreak, badge: stats.total >= 100 ? 'Expert' : 'Hacker', avatar: '', isSelf: true, tier: stats.total >= 100 ? 'indigo' : 'slate' },
    { rank: 5, name: 'David Kim', solves: 215, streak: 12, badge: 'Competent', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80', tier: 'amber' }
  ].sort((a, b) => b.solves - a.solves).map((m, i) => ({ ...m, rank: i + 1 }));

  // Export functions
  const handlePrint = () => {
    window.print();
  };

  const handleShareProfile = () => {
    const mockLink = `https://leettracker.io/profile/warrior-${Math.floor(Math.random() * 9000 + 1000)}`;
    navigator.clipboard.writeText(mockLink);
    toast.success('Public portfolio link copied to clipboard!', {
      style: { background: '#0f172a', color: '#f8fafc', border: '1px solid rgba(148, 163, 184, 0.15)' }
    });
  };

  const handleShareAchievement = () => {
    toast.success('Achievement card downloaded! Ready for sharing on LinkedIn.', {
      icon: '🎉',
      style: { background: '#0f172a', color: '#f8fafc', border: '1px solid rgba(148, 163, 184, 0.15)' }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 print:bg-white print:text-black">
      {/* Header & Share Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 print:hidden">
        <div className="flex flex-col gap-2">
          <h2 className="text-4xl font-bold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Analytics & Insights
          </h2>
          <p className="text-slate-400 text-lg">
            Complete dynamic breakdowns of algorithmic performance, strengths, and comparative rankings.
          </p>
        </div>

        {/* Action Group Buttons */}
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" size="sm" icon={Printer} onClick={handlePrint}>
            Export PDF
          </Button>
          <Button variant="ghost" size="sm" icon={Share2} onClick={handleShareAchievement} className="text-slate-400 hover:text-white">
            Share Achievements
          </Button>
          <Button variant="primary" size="sm" icon={Globe} onClick={handleShareProfile}>
            Share Profile
          </Button>
        </div>
      </div>

      {/* Grid: Calendar Heatmap + AI Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:hidden">
        <div className="lg:col-span-2">
          <CalendarHeatmap heatmapData={analytics.heatmapData} />
        </div>
        <div className="lg:col-span-1">
          <AIStudyAssistant />
        </div>
      </div>

      {/* Dynamic Sub-tab Selector */}
      <div className="flex gap-2 border-b border-white/5 pb-2 print:hidden">
        <button
          onClick={() => setActiveSubTab('mastery')}
          className={`px-4 py-2 font-semibold text-sm rounded-xl transition-all ${
            activeSubTab === 'mastery'
              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          🎓 Topic Mastery Tracker
        </button>
        <button
          onClick={() => setActiveSubTab('leaderboard')}
          className={`px-4 py-2 font-semibold text-sm rounded-xl transition-all ${
            activeSubTab === 'leaderboard'
              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          🏆 Global Leaderboard
        </button>
      </div>

      {/* Tab Contents: Topic Mastery Center */}
      {activeSubTab === 'mastery' && (
        <Card hoverGlow className="print:border-none print:shadow-none">
          <CardHeader divider className="print:hidden">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
              <div className="p-2 bg-indigo-500/20 rounded-lg">
                <BookOpen size={18} className="text-indigo-400" />
              </div>
              Topic Mastery Center
            </h3>
            <p className="text-slate-500 text-xs mt-1">Weighted progress points computed from solve volumes.</p>
          </CardHeader>
          <CardContent className="p-6">
            {topicMastery.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                Unlock topic masteries by logging solved problems!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topicMastery.map((mastery, idx) => (
                  <div key={idx} className="bg-slate-900/30 border border-white/5 rounded-2xl p-5 hover:border-indigo-500/20 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-slate-100 text-base">{mastery.name}</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          {mastery.counts.easy} Easy • {mastery.counts.medium} Medium • {mastery.counts.hard} Hard
                        </p>
                      </div>
                      <Badge variant={mastery.level === 'Grandmaster' ? 'hard' : mastery.level === 'Expert' ? 'indigo' : 'medium'}>
                        {mastery.level}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700"
                          style={{ width: `${mastery.percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-indigo-400 shrink-0 w-8 text-right">
                        {mastery.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tab Contents: Global Leaderboard */}
      {activeSubTab === 'leaderboard' && (
        <Card hoverGlow className="print:hidden">
          <CardHeader divider>
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
              <div className="p-2 bg-indigo-500/20 rounded-lg">
                <Trophy size={18} className="text-indigo-400" />
              </div>
              Competitive Global Standings
            </h3>
            <p className="text-slate-500 text-xs mt-1">Mock standings visualizing competitive tiers and achievements.</p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5 overflow-hidden rounded-b-3xl">
              {leaderboardMock.map((member, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center justify-between p-5 hover:bg-slate-800/20 transition-all ${
                    member.isSelf ? 'bg-indigo-500/5 border-y border-indigo-500/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank bubble */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      member.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                      member.rank === 2 ? 'bg-slate-400/20 text-slate-350' :
                      member.rank === 3 ? 'bg-amber-900/30 text-amber-500' : 'text-slate-500'
                    }`}>
                      #{member.rank}
                    </div>

                    {/* Member image */}
                    {member.avatar ? (
                      <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5">
                        <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-extrabold text-xs text-white">
                          U
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                        {member.name}
                        {member.isSelf && <Badge variant="indigo" size="sm" className="!py-0.5">Self</Badge>}
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">LeetCode Warrior Tier</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-200">{member.solves} solved</p>
                      <p className="text-[9px] text-slate-500 mt-0.5">Solve index</p>
                    </div>

                    <div className="flex items-center gap-1 bg-amber-500/5 border border-amber-500/10 rounded-xl px-2.5 py-1 text-amber-400 font-bold text-xs">
                      <Zap size={12} /> {member.streak}d
                    </div>

                    <Badge variant={member.tier}>
                      {member.badge}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Visual Analytics Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-4">Difficulty Breakdown</h3>
          <DifficultyChart data={analytics.difficultyData} />
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-4">Top Topics</h3>
          <TopicChart data={analytics.topicData} />
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-2">Weekly Activity</h3>
          <ActivityChart data={analytics.activityData} />
        </Card>
      </div>

      {/* Dynamic Achievements & Productivity details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AchievementBadges />
        </div>
        <div className="lg:col-span-1 print:hidden">
          <LazyWrapper>
            <ProductivityInsights
              solvedToday={analytics.solvedToday}
              avgPerDay={analytics.avgPerDay}
              daysActive={analytics.daysActive}
              weeklyTrend={analytics.weeklyTrend}
              totalProblems={stats.total}
            />
          </LazyWrapper>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
