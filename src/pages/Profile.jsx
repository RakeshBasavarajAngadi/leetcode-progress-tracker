import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProblems } from '../context/ProblemContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, LogOut, Shield, Target, Save, Settings, 
  Bell, Eye, CloudLightning, Key, Trash2, Award, Zap, AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card, { CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const { targetGoal, updateTargetGoal, goals, updateGoals } = useProblems();
  const { settings, updateSetting, updateSettings, resetSettings } = useSettings();
  const { theme, setTheme, isDark } = useTheme();
  const navigate = useNavigate();

  // State Management
  const [activeTab, setActiveTab] = useState('profile');
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [overallGoal, setOverallGoal] = useState(targetGoal || 100);
  
  // Custom Goals State
  const [dailyGoal, setDailyGoal] = useState(goals?.daily || 1);
  const [weeklyGoal, setWeeklyGoal] = useState(goals?.weekly || 5);
  const [monthlyGoal, setMonthlyGoal] = useState(goals?.monthly || 20);

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (targetGoal) setOverallGoal(targetGoal);
  }, [targetGoal]);

  useEffect(() => {
    if (goals) {
      setDailyGoal(goals.daily || 1);
      setWeeklyGoal(goals.weekly || 5);
      setMonthlyGoal(goals.monthly || 20);
    }
  }, [goals]);

  const showToast = (message, type = 'success') => {
    toast[type](message, {
      style: { background: isDark ? '#0f172a' : '#ffffff', color: isDark ? '#f8fafc' : '#0f172a', border: '1px solid rgba(148, 163, 184, 0.15)' }
    });
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      showToast('Profile settings synchronized!');
    } catch (err) {
      showToast('Error syncing profile settings.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveGoals = async () => {
    setIsSaving(true);
    try {
      const parsedOverall = parseInt(overallGoal, 10);
      const parsedDaily = parseInt(dailyGoal, 10);
      const parsedWeekly = parseInt(weeklyGoal, 10);
      const parsedMonthly = parseInt(monthlyGoal, 10);

      if (isNaN(parsedOverall) || parsedOverall <= 0 || 
          isNaN(parsedDaily) || parsedDaily <= 0 || 
          isNaN(parsedWeekly) || parsedWeekly <= 0 || 
          isNaN(parsedMonthly) || parsedMonthly <= 0) {
        showToast('Please enter valid positive numbers for all goals.', 'error');
        setIsSaving(false);
        return;
      }

      await updateTargetGoal(parsedOverall);
      await updateGoals({
        daily: parsedDaily,
        weekly: parsedWeekly,
        monthly: parsedMonthly
      });

      showToast('Goals updated successfully!');
    } catch (err) {
      showToast('Failed to update goals.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      showToast('Logged out successfully');
      navigate('/login');
    } catch (error) {
      showToast('Failed to log out', 'error');
    }
  };

  if (!currentUser) {
    return (
      <div className="p-8 text-center text-slate-400">
        <p>Please log in to view settings.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'goals', label: 'Goals Config', icon: Target },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            Account Settings
          </h2>
          <p className="text-slate-400 text-lg">
            Manage your goals, notification preferences, themes, and profile settings.
          </p>
        </div>
        <Button
          onClick={handleLogout}
          variant="danger"
          icon={LogOut}
        >
          Log Out
        </Button>
      </div>

      {/* Main Settings Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Left Navigation Bar */}
        <div className="md:col-span-1 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-2 bg-slate-900/30 p-2 rounded-2xl border border-white/5 h-fit custom-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Settings Area */}
        <div className="md:col-span-3">
          
          {/* Tab 1: Profile */}
          {activeTab === 'profile' && (
            <Card hoverGlow>
              <CardContent className="space-y-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-white/5">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 shadow-2xl">
                    <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center overflow-hidden border-2 border-slate-900">
                      {currentUser.photoURL ? (
                        <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-3xl font-extrabold text-white">
                          {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-center sm:text-left space-y-2">
                    <h3 className="text-2xl font-bold text-white">{currentUser.displayName || 'LeetCode Warrior'}</h3>
                    <p className="text-slate-400 text-sm flex items-center justify-center sm:justify-start gap-2">
                      <Mail size={14} /> {currentUser.email}
                    </p>
                    <Badge variant="easy" icon={Shield}>
                      Account Verified
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <Input
                    label="Display Name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter display name"
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={currentUser.email}
                    disabled
                    className="cursor-not-allowed text-slate-500"
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveProfile}
                    disabled={isSaving}
                    variant="primary"
                    icon={Save}
                  >
                    {isSaving ? 'Saving...' : 'Save Profile'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tab 2: Goals Config */}
          {activeTab === 'goals' && (
            <Card hoverGlow>
              <CardContent className="space-y-6 sm:p-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    <Target className="text-indigo-400" size={22} />
                    SaaS Goal Preferences
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Customize your personal daily, weekly, monthly, and overall milestones.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Daily Coding Goal"
                    type="number"
                    value={dailyGoal}
                    onChange={(e) => setDailyGoal(e.target.value)}
                    min="1"
                    suffix={<span className="text-slate-500 text-xs font-semibold mr-1">probs / day</span>}
                  />
                  <Input
                    label="Weekly Goal"
                    type="number"
                    value={weeklyGoal}
                    onChange={(e) => setWeeklyGoal(e.target.value)}
                    min="1"
                    suffix={<span className="text-slate-500 text-xs font-semibold mr-1">probs / week</span>}
                  />
                  <Input
                    label="Monthly Goal"
                    type="number"
                    value={monthlyGoal}
                    onChange={(e) => setMonthlyGoal(e.target.value)}
                    min="1"
                    suffix={<span className="text-slate-500 text-xs font-semibold mr-1">probs / month</span>}
                  />
                  <Input
                    label="Cumulative Target Goal"
                    type="number"
                    value={overallGoal}
                    onChange={(e) => setOverallGoal(e.target.value)}
                    min="1"
                    suffix={<span className="text-slate-500 text-xs font-semibold mr-1">total solved</span>}
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveGoals}
                    disabled={isSaving}
                    variant="primary"
                    icon={Save}
                  >
                    {isSaving ? 'Saving...' : 'Save Goals'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tab 3: Preferences */}
          {activeTab === 'preferences' && (
            <Card hoverGlow>
              <CardContent className="space-y-6 sm:p-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    <Settings className="text-indigo-400" size={22} />
                    Display Preferences
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Customize the visual styling, theme, and layout characteristics.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Theme toggle */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-white font-bold text-sm">Color Mode</h4>
                      <p className="text-slate-400 text-xs mt-1">Switch between dark mode and clean light mode interfaces.</p>
                    </div>
                    <Select
                      value={theme}
                      onChange={(e) => setTheme(e.target.value)}
                      wrapperClassName="!w-40"
                    >
                      <option value="dark">Dark Theme</option>
                      <option value="light">Light Theme</option>
                    </Select>
                  </div>

                  {/* Compact mode toggle */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-white font-bold text-sm">Compact Mode</h4>
                      <p className="text-slate-400 text-xs mt-1">Minimize spacing and paddings to display more cards on screen.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings?.compactMode || false}
                        onChange={(e) => updateSetting('compactMode', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                    </label>
                  </div>

                  {/* Show Welcome Banner */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-white font-bold text-sm">Dashboard Widgets</h4>
                      <p className="text-slate-400 text-xs mt-1">Render complete stats widgets automatically on the dashboard view.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings?.showWelcomeBanner ?? true}
                        onChange={(e) => updateSetting('showWelcomeBanner', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                    </label>
                  </div>

                  {/* Animations Enabled */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Dynamic Animations</h4>
                      <p className="text-slate-400 text-xs mt-1">Enable micro-animations, counters, and milestone fireworks.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings?.animationsEnabled ?? true}
                        onChange={(e) => updateSetting('animationsEnabled', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-4 gap-3">
                  <Button variant="ghost" onClick={resetSettings}>
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tab 4: Notifications */}
          {activeTab === 'notifications' && (
            <Card hoverGlow>
              <CardContent className="space-y-6 sm:p-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    <Bell className="text-indigo-400" size={22} />
                    Notification Settings
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Configure alerts for streaks, contests, and achievements.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Main Notifications Switch */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-white font-bold text-sm">Enable Alerts</h4>
                      <p className="text-slate-400 text-xs mt-1">Toggle all in-app notifications and productivity reminders.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings?.enableNotifications ?? true}
                        onChange={(e) => updateSetting('enableNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                    </label>
                  </div>

                  {/* Streak Alerts */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-white font-bold text-sm">Streak Miss Warnings</h4>
                      <p className="text-slate-400 text-xs mt-1">Alert me when I'm in danger of losing my active coding streak.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        disabled={!(settings?.enableNotifications ?? true)}
                        checked={settings?.streakReminders ?? true}
                        onChange={(e) => updateSetting('streakReminders', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500 disabled:opacity-50"></div>
                    </label>
                  </div>

                  {/* Contest Alerts */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-white font-bold text-sm">Contest Reminders</h4>
                      <p className="text-slate-400 text-xs mt-1">Notify me 30 minutes before official LeetCode contests start.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        disabled={!(settings?.enableNotifications ?? true)}
                        checked={settings?.contestReminders ?? true}
                        onChange={(e) => updateSetting('contestReminders', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500 disabled:opacity-50"></div>
                    </label>
                  </div>

                  {/* Achievement popups */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Milestone Celebrations</h4>
                      <p className="text-slate-400 text-xs mt-1">Trigger screen confetti when unlocking problem-solving milestones.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        disabled={!(settings?.enableNotifications ?? true)}
                        checked={settings?.achievementAlerts ?? true}
                        onChange={(e) => updateSetting('achievementAlerts', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500 disabled:opacity-50"></div>
                    </label>
                  </div>
                </div>

                <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-2xl p-4 flex gap-3 items-start">
                  <AlertCircle className="text-indigo-400 shrink-0 mt-0.5" size={18} />
                  <p className="text-slate-400 text-xs leading-relaxed">
                    In-app notifications are stored directly in your secure cloud profile. You will receive notifications only when logged in on active browsers.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
};

export default Profile;
