import React, { useMemo } from 'react';
import { format, eachDayOfInterval, subMonths, startOfWeek, getDay } from 'date-fns';

const CalendarHeatmap = ({ heatmapData = {} }) => {
  const { days, maxCount, months } = useMemo(() => {
    const end = new Date();
    const start = subMonths(end, 5);
    const allDays = eachDayOfInterval({ start, end });

    let maxCount = 0;
    const days = allDays.map(d => {
      const dateStr = format(d, 'yyyy-MM-dd');
      const count = heatmapData[dateStr] || 0;
      maxCount = Math.max(maxCount, count);
      return { date: d, dateStr, count, dayOfWeek: getDay(d) };
    });

    // Group by month for labels
    const monthSet = new Map();
    days.forEach((d, i) => {
      const monthLabel = format(d.date, 'MMM');
      if (!monthSet.has(monthLabel)) {
        monthSet.set(monthLabel, i);
      }
    });
    const months = Array.from(monthSet.entries());

    return { days, maxCount, months };
  }, [heatmapData]);

  const getColor = (count) => {
    if (count === 0) return 'bg-slate-800/60';
    if (maxCount <= 1) return 'bg-emerald-500';
    const intensity = count / maxCount;
    if (intensity <= 0.25) return 'bg-emerald-900/80';
    if (intensity <= 0.5) return 'bg-emerald-700/80';
    if (intensity <= 0.75) return 'bg-emerald-500/80';
    return 'bg-emerald-400';
  };

  // Organize days into weekly columns
  const weeks = useMemo(() => {
    const result = [];
    let currentWeek = new Array(7).fill(null);
    
    days.forEach((day, i) => {
      const dow = day.dayOfWeek;
      currentWeek[dow] = day;
      
      if (dow === 6 || i === days.length - 1) {
        result.push([...currentWeek]);
        currentWeek = new Array(7).fill(null);
      }
    });
    
    return result;
  }, [days]);

  const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5">
      <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
        📅 Activity Heatmap
      </h3>
      <p className="text-slate-500 text-xs mb-4">Last 6 months of coding activity</p>

      <div className="overflow-x-auto">
        <div className="flex gap-[3px] min-w-[600px]">
          {/* Day labels */}
          <div className="flex flex-col gap-[3px] mr-1">
            {dayLabels.map((label, i) => (
              <div key={i} className="h-[13px] text-[9px] text-slate-600 flex items-center justify-end pr-1 w-6">
                {label}
              </div>
            ))}
          </div>

          {/* Weeks */}
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => (
                <div
                  key={di}
                  className={`w-[13px] h-[13px] rounded-[3px] transition-all duration-200 ${
                    day ? `${getColor(day.count)} hover:ring-1 hover:ring-white/30 cursor-pointer` : 'bg-transparent'
                  }`}
                  title={day ? `${day.dateStr}: ${day.count} problem${day.count !== 1 ? 's' : ''}` : ''}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-4">
        <span className="text-[10px] text-slate-600">
          {Object.values(heatmapData).reduce((s, v) => s + v, 0)} contributions in last 6 months
        </span>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-slate-600 mr-1">Less</span>
          <div className="w-[10px] h-[10px] rounded-[2px] bg-slate-800/60" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-900/80" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-700/80" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-500/80" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-400" />
          <span className="text-[10px] text-slate-600 ml-1">More</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarHeatmap;
