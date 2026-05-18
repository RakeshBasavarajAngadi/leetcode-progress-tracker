import React from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';

/**
 * Premium SaaS Dropdown Selector
 * Overrides native select controls with custom icon, borders, and animations.
 */
const Select = React.forwardRef(({
  label,
  id,
  options = [],
  error,
  className = '',
  wrapperClassName = '',
  children,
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
        <select
          ref={ref}
          id={id}
          className={`
            w-full bg-slate-950/40 text-slate-100 rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none appearance-none transition-all duration-300 shadow-inner border cursor-pointer
            ${error 
              ? 'border-rose-500/50 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10' 
              : 'border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10'}
            ${className}
          `}
          {...props}
        >
          {children || options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500 transition-colors duration-250 focus-within:text-indigo-400">
          <ChevronDown size={18} />
        </div>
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

Select.displayName = 'Select';

export default Select;
