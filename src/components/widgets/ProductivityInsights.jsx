import React from 'react';
import { BarChart3, TrendingUp, Clock, Zap, Calendar } from 'lucide-react';
import { useAnimatedCounter } from '../../hooks/useUtilHooks';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';

const ProductivityInsights = ({ 
  solvedToday = 0, 
  avgPerDay = 0, 
  daysActive = 0, 
  weeklyTrend = [],
  totalProblems = 0 
}) => {
  const animatedTotal = useAnimatedCounter(totalProblems, 1200);
  const animatedDays = useAnimatedCounter(daysActive, 1000);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel p-2.5 rounded-lg border border-white/10 shadow-xl">
          <p className="text-xs font-bold text-white">{payload[0].value} problems</p>
        </div>
      );
    }
    return null;
  };

  const insights = [
    { 
      icon: Zap, 
      label: 'Today', 
      value: solvedToday, 
      color: 'text-emerald-400', 
      bg: 'bg-emerald-500/10',
      suffix: 'solved'
    },
    { 
      icon: TrendingUp, 
      label: 'Avg/Day', 
      value: avgPerDay, 
      color: 'text-blue-400', 
      bg: 'bg-blue-500/10',
      suffix: 'problems'
    },
    { 
      icon: Calendar, 
      label: 'Active Days', 
      value: animatedDays, 
      color: 'text-purple-400', 
      bg: 'bg-purple-500/10',
      suffix: 'days'
    },
    { 
      icon: Clock, 
      label: 'Total', 
      value: animatedTotal, 
      color: 'text-amber-400', 
      bg: 'bg-amber-500/10',
      suffix: 'solved'
    },
  ];

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 -mr-16 -mb-16 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2 relative z-10">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <BarChart3 size={18} className="text-blue-400" />
        </div>
        Productivity Insights
      </h3>

      {/* Quick stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-5 relative z-10">
        {insights.map((item, idx) => (
          <div key={idx} className="bg-slate-900/50 border border-white/5 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <item.icon size={12} className={item.color} />
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">{item.label}</span>
            </div>
            <p className={`text-lg font-bold ${item.color} tabular-nums`}>{item.value}</p>
            <p className="text-[10px] text-slate-600">{item.suffix}</p>
          </div>
        ))}
      </div>

      {/* Weekly trend chart */}
      {weeklyTrend.length > 0 && (
        <div className="relative z-10">
          <p className="text-xs text-slate-500 font-semibold mb-3">Weekly Trend (Last 4 Weeks)</p>
          <div className="h-28 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="week" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis hide allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {weeklyTrend.map((_, idx) => (
                    <Cell key={idx} fill={idx === weeklyTrend.length - 1 ? '#3b82f6' : '#1e3a5f'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductivityInsights;
