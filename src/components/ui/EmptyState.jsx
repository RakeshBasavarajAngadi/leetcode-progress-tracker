import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';

/**
 * Premium SaaS Empty State Component
 * Provides detailed messaging, vector-style icons, and optional CTAs.
 */
const EmptyState = ({
  title = 'No data found',
  description = 'There is currently no information to show here.',
  icon: Icon = Inbox,
  actionText,
  onActionClick,
  actionIcon = null,
  className = '',
  ...props
}) => {
  return (
    <div 
      className={`p-16 flex flex-col items-center justify-center text-center bg-slate-900/20 rounded-3xl border border-white/5 animate-in fade-in zoom-in-95 duration-500 ${className}`}
      {...props}
    >
      <div className="w-20 h-20 bg-slate-800/40 rounded-full flex items-center justify-center mb-6 border border-white/5 shadow-inner relative group-hover:scale-105 transition-transform duration-300">
        <div className="absolute inset-0 rounded-full bg-indigo-500/5 blur-md"></div>
        <Icon size={32} className="text-slate-500 relative z-10" />
      </div>
      <h4 className="text-xl font-bold text-slate-200 mb-2 tracking-tight">{title}</h4>
      <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">{description}</p>
      
      {actionText && onActionClick && (
        <Button
          variant="primary"
          size="sm"
          icon={actionIcon}
          onClick={onActionClick}
        >
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
