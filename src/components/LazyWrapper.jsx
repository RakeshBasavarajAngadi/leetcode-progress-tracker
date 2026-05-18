import React from 'react';
import { useLazyLoad } from '../hooks/useUtilHooks';

/**
 * LazyWrapper — Renders children only when the component scrolls into view.
 * Uses IntersectionObserver for performance optimization.
 */
const LazyWrapper = ({ children, fallback, className = '' }) => {
  const [ref, isVisible] = useLazyLoad({ threshold: 0.05 });

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : (
        fallback || (
          <div className="glass-card rounded-3xl p-6 border-white/5 animate-pulse min-h-[200px]">
            <div className="h-4 w-32 bg-slate-800 rounded mb-4"></div>
            <div className="h-48 bg-slate-800/50 rounded-2xl"></div>
          </div>
        )
      )}
    </div>
  );
};

export default LazyWrapper;
