import React, { useState, useMemo } from 'react';
import { Bell, Clock, Trophy, Plus, X, ChevronRight } from 'lucide-react';
import { format, isPast, isFuture, differenceInHours } from 'date-fns';
import { useLocalStorage } from '../../hooks/useUtilHooks';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';

const ContestWidget = () => {
  const [contests, setContests] = useLocalStorage('leetcode-contests', []);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [form, setForm] = useState({ name: '', date: '', rating: '' });

  // Upcoming LeetCode contests (static schedule — weekends)
  const upcomingContests = useMemo(() => {
    const now = new Date();
    const upcoming = [];
    // Generate next 3 LeetCode contest weekends
    for (let i = 0; i < 21; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() + i);
      if (d.getDay() === 0) { // Sunday
        d.setHours(8, 0, 0, 0); // 8:00 AM
        if (isFuture(d)) {
          upcoming.push({
            id: `weekly-${format(d, 'yyyy-MM-dd')}`,
            name: `Weekly Contest ${Math.floor(400 + i)}`,
            date: d.toISOString(),
            type: 'weekly',
          });
        }
      }
      if (d.getDay() === 6) { // Saturday
        d.setHours(20, 0, 0, 0); // 8:00 PM
        if (isFuture(d)) {
          upcoming.push({
            id: `biweekly-${format(d, 'yyyy-MM-dd')}`,
            name: `Biweekly Contest ${Math.floor(140 + i / 2)}`,
            date: d.toISOString(),
            type: 'biweekly',
          });
        }
      }
      if (upcoming.length >= 3) break;
    }
    return upcoming;
  }, []);

  const handleAddContest = () => {
    if (!form.name || !form.date) return;
    const newContest = {
      id: Date.now().toString(),
      name: form.name,
      date: new Date(form.date).toISOString(),
      rating: form.rating ? parseInt(form.rating) : null,
      participated: true,
    };
    setContests(prev => [...prev, newContest]);
    setForm({ name: '', date: '', rating: '' });
    setShowAddForm(false);
  };

  const removeContest = (id) => {
    setContests(prev => prev.filter(c => c.id !== id));
  };

  // Rating chart data from contest history
  const ratingData = useMemo(() => {
    return contests
      .filter(c => c.rating)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map((c, idx) => ({
        name: `#${idx + 1}`,
        rating: c.rating,
        contest: c.name,
      }));
  }, [contests]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel p-2.5 rounded-lg border border-white/10 shadow-xl">
          <p className="text-xs font-bold text-white">{payload[0].payload.contest}</p>
          <p className="text-xs text-cyan-400">Rating: {payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex items-center justify-between mb-5 relative z-10">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <div className="p-2 bg-cyan-500/20 rounded-lg">
            <Trophy size={18} className="text-cyan-400" />
          </div>
          Contests
        </h3>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="text-xs flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors px-2 py-1 rounded-lg border border-cyan-500/20 hover:bg-cyan-500/10"
        >
          <Plus size={12} /> Add Result
        </button>
      </div>

      {/* Add Contest Form */}
      {showAddForm && (
        <div className="mb-5 bg-slate-900/60 border border-white/5 rounded-xl p-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 relative z-10">
          <input
            type="text"
            placeholder="Contest Name"
            value={form.name}
            onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cyan-500/50"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm(prev => ({ ...prev, date: e.target.value }))}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cyan-500/50 [color-scheme:dark]"
            />
            <input
              type="number"
              placeholder="Rating"
              value={form.rating}
              onChange={(e) => setForm(prev => ({ ...prev, rating: e.target.value }))}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cyan-500/50"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={() => setShowAddForm(false)} className="text-xs text-slate-500 hover:text-slate-300 px-3 py-1.5 rounded-lg">Cancel</button>
            <button onClick={handleAddContest} className="text-xs bg-cyan-500 text-slate-950 font-bold px-3 py-1.5 rounded-lg hover:bg-cyan-400 transition-colors">Save</button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 mb-4 bg-slate-900/50 rounded-lg p-1 relative z-10">
        {['upcoming', 'history', 'rating'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 text-xs font-semibold py-1.5 rounded-md transition-all capitalize ${
              activeTab === tab ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="relative z-10">
        {/* Upcoming */}
        {activeTab === 'upcoming' && (
          <div className="space-y-2">
            {upcomingContests.length === 0 ? (
              <p className="text-center py-4 text-slate-500 text-sm">No upcoming contests</p>
            ) : (
              upcomingContests.map(contest => {
                const hoursUntil = differenceInHours(new Date(contest.date), new Date());
                return (
                  <div key={contest.id} className="bg-slate-900/40 border border-white/5 rounded-xl p-3 flex items-center justify-between group hover:bg-slate-800/40 transition-all">
                    <div>
                      <p className="text-sm font-medium text-slate-200">{contest.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Clock size={10} className="text-slate-600" />
                        <span className="text-[10px] text-slate-500">{format(new Date(contest.date), 'MMM dd, hh:mm a')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {hoursUntil <= 24 && (
                        <span className="text-[10px] px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20 font-bold flex items-center gap-1">
                          <Bell size={8} /> Soon!
                        </span>
                      )}
                      <ChevronRight size={14} className="text-slate-600" />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* History */}
        {activeTab === 'history' && (
          <div className="space-y-2 max-h-52 overflow-y-auto">
            {contests.length === 0 ? (
              <p className="text-center py-4 text-slate-500 text-sm">No contest history yet</p>
            ) : (
              contests
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(contest => (
                  <div key={contest.id} className="bg-slate-900/40 border border-white/5 rounded-xl p-3 flex items-center justify-between group">
                    <div>
                      <p className="text-sm font-medium text-slate-200">{contest.name}</p>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-[10px] text-slate-500">{format(new Date(contest.date), 'MMM dd, yyyy')}</span>
                        {contest.rating && (
                          <span className="text-[10px] text-cyan-400 font-bold">Rating: {contest.rating}</span>
                        )}
                      </div>
                    </div>
                    <button onClick={() => removeContest(contest.id)} className="text-slate-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all p-1">
                      <X size={12} />
                    </button>
                  </div>
                ))
            )}
          </div>
        )}

        {/* Rating Chart */}
        {activeTab === 'rating' && (
          <div>
            {ratingData.length < 2 ? (
              <p className="text-center py-8 text-slate-500 text-sm">Add at least 2 contests with ratings to see the chart</p>
            ) : (
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={ratingData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="rating" 
                      stroke="#22d3ee" 
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: '#22d3ee', stroke: '#0f172a', strokeWidth: 2 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContestWidget;
