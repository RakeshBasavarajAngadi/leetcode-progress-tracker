import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Code2, User, BookmarkCheck, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { currentUser } = useAuth() || {};

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/add', icon: PlusCircle, label: 'Add Problem' },
    { to: '/revisions', icon: BookmarkCheck, label: 'Revisions' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <aside 
      className={`w-64 glass border-r border-white/5 flex flex-col h-screen fixed top-0 left-0 z-30 transition-transform duration-300 ease-in-out md:translate-x-0 shadow-2xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-slate-900/50">
        <div className="flex items-center gap-3 text-indigo-400">
          <div className="p-2 bg-indigo-500/20 rounded-xl shadow-inner border border-indigo-500/20 animate-pulse-glow">
            <Code2 size={24} className="text-indigo-400" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">LeetTracker</span>
        </div>
      </div>
      <div className="flex-1 py-8 px-4 overflow-y-auto custom-scrollbar">
        <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Menu</p>
        <nav className="space-y-1.5">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 border border-transparent ${
                  isActive
                    ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 hover:border-white/5'
                }`
              }
            >
              <Icon size={20} />
              <span className="font-medium tracking-wide">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Quick Stats Mini */}
        <div className="mt-8 px-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Quick Access</p>
          <div className="space-y-2">
            <a
              href="https://leetcode.com/problemset/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-500 hover:text-amber-400 hover:bg-amber-500/5 transition-all text-sm border border-transparent hover:border-amber-500/10"
            >
              <span className="text-lg">🏆</span>
              <span className="font-medium">LeetCode</span>
            </a>
          </div>
        </div>
      </div>
      
      {currentUser && (
        <div className="p-6 border-t border-white/5 bg-slate-900/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px]">
              <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center overflow-hidden">
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="User" />
                ) : (
                  <span className="text-xs font-bold text-white">
                    {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'}
                  </span>
                )}
              </div>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-200 truncate">{currentUser.displayName || 'User'}</p>
              <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
