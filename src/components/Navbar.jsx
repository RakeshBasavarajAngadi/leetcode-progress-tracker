import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useProblems } from '../context/ProblemContext';
import { 
  Menu, Bell, Search, Sun, Moon, Sparkles, Command, 
  PlusCircle, BookOpen, User, Folder, Key, Settings, Trash2, X
} from 'lucide-react';
import toast from 'react-hot-toast';
import Button from './ui/Button';
import Badge from './ui/Badge';
import Card, { CardContent } from './ui/Card';

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const { currentUser } = useAuth() || {};
  const { toggleTheme, isDark } = useTheme();
  const { problems, clearAllProblems } = useProblems() || { problems: [], clearAllProblems: () => {} };

  // UI Overlays states
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [paletteSearch, setPaletteSearch] = useState('');
  const [paletteIndex, setPaletteIndex] = useState(0);

  // Notification states (live mock updates)
  const [notifications, setNotifications] = useState([
    { id: 1, title: '🔥 Streak Protected!', desc: 'You solved a problem today. Keep it up!', unread: true },
    { id: 2, title: '🏆 Achievement Unlocked', desc: 'Unlocked the "Hat Trick" coding badge!', unread: true },
    { id: 3, title: '⚡ Contest Alert', desc: 'LeetCode Weekly Contest starts in 30 minutes.', unread: false }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Ref locks for clicking outside overlays
  const notificationRef = useRef(null);
  const paletteInputRef = useRef(null);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle Command Palette (Ctrl+K or Cmd+K)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
      }
      
      // Close overlays on Escape
      if (e.key === 'Escape') {
        setShowCommandPalette(false);
        setShowNotifications(false);
      }

      // Keyboard navigation shortcuts (Alt + Key)
      if (e.altKey) {
        if (e.key.toLowerCase() === 'd') {
          e.preventDefault();
          navigate('/');
        }
        if (e.key.toLowerCase() === 'a') {
          e.preventDefault();
          navigate('/add');
        }
        if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          navigate('/revisions');
        }
        if (e.key.toLowerCase() === 'l') {
          e.preventDefault();
          navigate('/analytics');
        }
        if (e.key.toLowerCase() === 'p') {
          e.preventDefault();
          navigate('/profile');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  // Autofocus search on command palette load
  useEffect(() => {
    let timer;
    if (showCommandPalette) {
      timer = setTimeout(() => paletteInputRef.current?.focus(), 50);
      setPaletteSearch('');
      setPaletteIndex(0);
    }
    return () => clearTimeout(timer);
  }, [showCommandPalette]);

  // Click outside listener for notifications
  useEffect(() => {
    const clickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    toast.success('All notifications marked as read', {
      style: { background: '#0f172a', color: '#f8fafc', border: '1px solid rgba(148, 163, 184, 0.15)' }
    });
  };

  // Command palette filter options
  const staticCommands = [
    { label: '➕ Log New Solved Problem', action: () => navigate('/add'), icon: PlusCircle },
    { label: '📚 Open Bookmark Revisions', action: () => navigate('/revisions'), icon: BookOpen },
    { label: '📊 Deep Analytics & Heatmap', action: () => navigate('/analytics'), icon: Sparkles },
    { label: '⚙️ Account Settings Preferences', action: () => navigate('/profile'), icon: Settings },
    { label: '🌓 Toggle Color Scheme Theme', action: () => { toggleTheme(); toast.success('Theme toggled successfully!'); }, icon: Sun },
    { label: '⚠️ Clear All Solved Logs', action: () => { clearAllProblems(); toast.error('Logs cleared.'); }, icon: Trash2 }
  ];

  const filteredItems = useMemo(() => {
    if (!paletteSearch.trim()) return staticCommands;

    const term = paletteSearch.toLowerCase();
    
    // Filter solved problems matches
    const problemMatches = problems
      .filter(p => p.name.toLowerCase().includes(term) || (p.topic && p.topic.toLowerCase().includes(term)))
      .map(p => ({
        label: `🔎 Solved: ${p.name} (${p.difficulty})`,
        action: () => navigate(`/edit/${p.id}`),
        icon: Folder
      }))
      .slice(0, 4);

    const commandMatches = staticCommands.filter(cmd => cmd.label.toLowerCase().includes(term));
    return [...commandMatches, ...problemMatches];
  }, [paletteSearch, problems, navigate]);

  const handlePaletteSelect = (item) => {
    if (item) {
      item.action();
      setShowCommandPalette(false);
    }
  };

  const handlePaletteKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPaletteIndex(prev => (prev + 1) % filteredItems.length);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPaletteIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      handlePaletteSelect(filteredItems[paletteIndex]);
    }
  };

  return (
    <header className="h-20 glass-panel flex items-center justify-between px-4 sm:px-8 sticky top-0 z-20 transition-all duration-300 print:hidden">
      
      {/* Search Trigger Command Bar */}
      <div className="flex items-center gap-4 w-full">
        <button 
          onClick={toggleSidebar}
          className="md:hidden text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-slate-800/50 border border-transparent hover:border-white/5 cursor-pointer"
        >
          <Menu size={24} />
        </button>
        
        {/* Command Palette Trigger Input */}
        <button 
          onClick={() => setShowCommandPalette(true)}
          className="hidden sm:flex items-center gap-3 bg-slate-900/50 border border-white/5 rounded-2xl px-4 py-2.5 w-64 hover:border-indigo-500/30 text-left transition-all duration-200 cursor-pointer shadow-inner"
        >
          <Search size={16} className="text-slate-500" />
          <span className="text-xs text-slate-500 flex-1">Search or type cmd...</span>
          <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-slate-800 text-[10px] text-slate-400 font-bold border border-slate-700/60 rounded-md">
            <Command size={10} /> K
          </kbd>
        </button>
      </div>
      
      {/* Right Navbar Controls */}
      <div className="flex items-center gap-4 text-slate-400 shrink-0 relative">
        
        {/* Mobile Search Button */}
        <button 
          onClick={() => setShowCommandPalette(true)}
          className="sm:hidden p-2.5 rounded-full hover:bg-slate-800/50 hover:text-white transition-colors border border-transparent hover:border-white/5 cursor-pointer"
        >
          <Search size={20} />
        </button>

        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          title={`Switch theme`}
          className="hover:text-white transition-all duration-200 p-2.5 rounded-full hover:bg-slate-800/50 border border-transparent hover:border-white/5 hover:shadow-md cursor-pointer"
        >
          {isDark ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-500" />}
        </button>

        {/* Notifications Icon and Dropdown */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative hover:text-white transition-all duration-200 p-2.5 rounded-full hover:bg-slate-800/50 border border-transparent hover:border-white/5 hover:shadow-md cursor-pointer ${
              showNotifications ? 'bg-slate-800/50 text-white' : ''
            }`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-rose-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center border border-[#0B0F19]">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 glass-card rounded-2xl border-white/10 shadow-2xl z-50 overflow-hidden animate-fade-scale">
              <div className="p-4 border-b border-white/5 bg-slate-900/40 flex justify-between items-center">
                <h4 className="font-bold text-slate-100 text-xs tracking-wider uppercase">Notifications</h4>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllRead}
                    className="text-[10px] font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <div className="divide-y divide-white/5 max-h-64 overflow-y-auto custom-scrollbar">
                {notifications.map((n) => (
                  <div key={n.id} className={`p-4 hover:bg-slate-800/30 transition-all ${n.unread ? 'bg-indigo-500/[0.02]' : ''}`}>
                    <h5 className="font-bold text-slate-200 text-xs flex justify-between items-center">
                      {n.title}
                      {n.unread && <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>}
                    </h5>
                    <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <Link 
          to="/profile" 
          className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all hover:scale-105 border border-white/10 overflow-hidden shrink-0"
        >
          {currentUser?.photoURL ? (
            <img src={currentUser.photoURL} alt={currentUser.displayName || "User"} className="w-full h-full object-cover" />
          ) : (
            <span className="text-lg font-bold">
              {currentUser?.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'}
            </span>
          )}
        </Link>
      </div>

      {/* ========================================================
          COMMAND PALETTE MODAL BACKDROP & OVERLAY
          ======================================================== */}
      {showCommandPalette && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-20 animate-in fade-in duration-200">
          <div 
            className="absolute inset-0"
            onClick={() => setShowCommandPalette(false)}
          />
          <div className="relative glass-card rounded-3xl w-full max-w-xl shadow-2xl border-white/10 overflow-hidden transform transition-all animate-fade-scale">
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 bg-slate-900/40">
              <Command size={18} className="text-slate-500 shrink-0" />
              <input
                ref={paletteInputRef}
                type="text"
                placeholder="Search solved problems or execute commands..."
                value={paletteSearch}
                onChange={(e) => { setPaletteSearch(e.target.value); setPaletteIndex(0); }}
                onKeyDown={handlePaletteKeyDown}
                className="bg-transparent border-none outline-none text-sm text-slate-100 w-full placeholder:text-slate-500"
              />
              <button 
                onClick={() => setShowCommandPalette(false)}
                className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-800/50 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* List Results */}
            <div className="max-h-80 overflow-y-auto p-2.5 space-y-1 custom-scrollbar">
              {filteredItems.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No matching command or solved problem found.
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon || Folder;
                  const isSelected = idx === paletteIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => handlePaletteSelect(item)}
                      onMouseEnter={() => setPaletteIndex(idx)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all text-left cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10' 
                          : 'text-slate-400 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon size={16} className={isSelected ? 'text-indigo-400' : 'text-slate-500'} />
                        <span className="text-xs font-semibold truncate">{item.label}</span>
                      </div>
                      {isSelected && (
                        <span className="text-[9px] font-bold bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded uppercase tracking-wider">
                          Enter
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer shortcuts */}
            <div className="px-5 py-3 border-t border-white/5 bg-slate-950/40 text-[9px] text-slate-500 flex justify-between items-center shrink-0">
              <div className="flex gap-4">
                <span><kbd className="font-bold border border-slate-700/60 rounded px-1 py-0.5 bg-slate-800">↑↓</kbd> Navigate</span>
                <span><kbd className="font-bold border border-slate-700/60 rounded px-1 py-0.5 bg-slate-800">Enter</kbd> Select</span>
                <span><kbd className="font-bold border border-slate-700/60 rounded px-1 py-0.5 bg-slate-800">Esc</kbd> Close</span>
              </div>
              <div className="flex gap-3">
                <span><kbd className="font-bold border border-slate-700/60 rounded px-1 py-0.5 bg-slate-800">Alt+D</kbd> Dash</span>
                <span><kbd className="font-bold border border-slate-700/60 rounded px-1 py-0.5 bg-slate-800">Alt+A</kbd> Add</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
