import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Premium SaaS Textarea Component
 */
const Textarea = React.forwardRef(({
  label,
  id,
  placeholder,
  error,
  rows = 3,
  className = '',
  wrapperClassName = '',
  ...props
}, ref) => {
  return (
    <div className={`space-y-2 w-full ${wrapperClassName}`}>
      {label && (
        <label htmlFor={id} className="block text-xs font-bold uppercase tracking-widest text-slate-400">
          {label}
        </label>
      )}
      <div className="relative">
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          placeholder={placeholder}
          className={`
            w-full bg-slate-950/40 text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 shadow-inner border resize-none
            ${error 
              ? 'border-rose-500/50 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10' 
              : 'border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10'}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-rose-400 text-xs font-semibold flex items-center gap-1.5 mt-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
          <AlertCircle size={14} className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
