import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Premium SaaS Input Component
 * Integrates error boundary styling, inner/outer icons, and sleek transitions.
 */
const Input = React.forwardRef(({
  label,
  id,
  type = 'text',
  placeholder,
  error,
  icon: Icon = null,
  suffix: Suffix = null,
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
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none transition-colors duration-250 focus-within:text-indigo-400">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          id={id}
          placeholder={placeholder}
          className={`
            w-full bg-slate-950/40 text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 shadow-inner border
            [color-scheme:dark]
            ${Icon ? 'pl-11' : ''}
            ${Suffix ? 'pr-11' : ''}
            ${error 
              ? 'border-rose-500/50 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10' 
              : 'border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10'}
            ${className}
          `}
          {...props}
        />
        {Suffix && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
            {Suffix}
          </div>
        )}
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

Input.displayName = 'Input';

export default Input;
