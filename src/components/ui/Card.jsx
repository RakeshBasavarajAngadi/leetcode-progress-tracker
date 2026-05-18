import React from 'react';

/**
 * Premium SaaS Card Component
 * Enforces cohesive styling layout (glassmorphism, subtle borders, custom hover glows).
 */
const Card = ({
  children,
  className = '',
  hoverGlow = false,
  glass = true,
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        rounded-3xl border border-white/5 transition-all duration-300 relative overflow-hidden
        ${glass ? 'glass-card' : 'bg-slate-900 border-slate-800'}
        ${hoverGlow ? 'group hover:border-indigo-500/20 hover:shadow-indigo-500/5' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Decorative Blur Background inside the Card for Premium feel */}
      {hoverGlow && (
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/10 transition-all duration-500"></div>
      )}
      {children}
    </div>
  );
};

export const CardHeader = ({
  children,
  className = '',
  divider = false,
  ...props
}) => (
  <div 
    className={`p-6 flex items-center justify-between ${divider ? 'border-b border-white/5 bg-slate-900/20' : ''} ${className}`}
    {...props}
  >
    {children}
  </div>
);

export const CardContent = ({
  children,
  className = '',
  ...props
}) => (
  <div className={`p-6 relative z-10 ${className}`} {...props}>
    {children}
  </div>
);

export const CardFooter = ({
  children,
  className = '',
  divider = false,
  ...props
}) => (
  <div 
    className={`px-6 py-4 flex items-center justify-end ${divider ? 'border-t border-white/5 bg-slate-900/20' : ''} ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Card;
