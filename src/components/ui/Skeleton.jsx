import React from 'react';

/**
 * Premium SaaS Skeleton Component
 * Provides responsive bone animations and customizable layout blocks.
 */
export const Skeleton = ({
  className = '',
  circle = false,
  ...props
}) => {
  return (
    <div
      className={`
        bg-slate-800/60 animate-pulse
        ${circle ? 'rounded-full' : 'rounded-lg'}
        ${className}
      `}
      {...props}
    />
  );
};

export const SkeletonCard = () => (
  <div className="glass-card rounded-2xl p-6 animate-pulse border-white/5 space-y-4">
    <div className="flex justify-between items-start">
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-16" />
      </div>
      <Skeleton className="h-12 w-12 rounded-xl" />
    </div>
  </div>
);

export const SkeletonWidget = () => (
  <div className="glass-card rounded-3xl p-6 border-white/5 animate-pulse space-y-4 min-h-[200px]">
    <div className="flex items-center justify-between">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-10 w-10 rounded-xl" />
    </div>
    <Skeleton className="h-24 w-full rounded-2xl" />
    <div className="flex gap-2">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-8 w-2/3" />
    </div>
  </div>
);

export const SkeletonProblemRow = () => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b border-white/5 animate-pulse gap-4">
    <div className="space-y-2 flex-1">
      <Skeleton className="h-5 w-48" />
      <div className="flex items-center gap-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
    <div className="flex items-center gap-4">
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="h-8 w-16 rounded-xl" />
    </div>
  </div>
);

export default Skeleton;
