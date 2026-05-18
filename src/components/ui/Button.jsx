import React from 'react';

/**
 * Premium SaaS Button Component
 * Features rich visual feedback, micro-animations, loading states, and size/variant controls.
 */
const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  icon: Icon = null,
  iconPosition = 'left',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold tracking-wide rounded-xl transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0F19] disabled:opacity-50 disabled:cursor-not-allowed active:scale-98 shadow-sm';
  
  const variants = {
    primary: 'text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 border-transparent shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 focus:ring-indigo-500/50',
    secondary: 'text-slate-300 hover:text-white bg-slate-900/50 border-slate-850 hover:bg-slate-800/60 focus:ring-indigo-500/30',
    danger: 'text-rose-400 hover:text-white bg-rose-500/10 border-rose-500/20 hover:bg-rose-500 hover:border-transparent shadow-rose-500/10 hover:shadow-rose-500/20 hover:-translate-y-0.5 focus:ring-rose-500/50',
    success: 'text-emerald-400 hover:text-white bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500 hover:border-transparent shadow-emerald-500/10 hover:-translate-y-0.5 focus:ring-emerald-500/50',
    cyan: 'text-cyan-400 hover:text-slate-950 bg-cyan-500/10 border-cyan-500/20 hover:bg-cyan-500 hover:border-transparent hover:text-slate-950 hover:-translate-y-0.5 focus:ring-cyan-500/50',
    ghost: 'text-slate-400 hover:text-slate-200 bg-transparent border-transparent hover:bg-slate-800/40 focus:ring-indigo-500/10',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base rounded-2xl gap-2.5',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 14 : 18} className="shrink-0" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 14 : 18} className="shrink-0" />}
        </>
      )}
    </button>
  );
};

export default Button;
