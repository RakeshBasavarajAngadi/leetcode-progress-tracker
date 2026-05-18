import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Terminal, Shield, Target, Zap, ArrowRight, Star, 
  Sparkles, Award, Play, Award as Trophy 
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardContent } from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const Landing = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const features = [
    {
      icon: Target,
      title: 'Precision Analytics',
      desc: 'Visualize solved problems with difficulty curves, weekly frequency charts, and dynamic topic masteries.',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: Zap,
      title: 'Gamified Streaks',
      desc: 'Maintain coding consistency with daily streaks, streak miss mitigators, and interactive milestone badges.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Sparkles,
      title: 'AI Study Assistant',
      desc: 'Get highly personalized question selections, customized topic masteries, and automated productivity insights.',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer @ Google',
      comment: 'LeetTracker revolutionized my interview prep. The daily goal tracker and streak badges kept me focused for 4 straight months until I landed my dream role!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Marcus K.',
      role: 'MSc Computer Science Student',
      comment: 'The revision bookmarking is a game-changer. I categorized high-priority graph questions and easily mastered dynamic programming. Absolutely premium design.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    }
  ];

  const pricingTiers = [
    {
      name: 'Hacker',
      price: 'Free',
      period: 'forever',
      desc: 'Perfect for casual coding and progress tracking.',
      features: ['Up to 100 Solved Problems', 'Local Storage Backup', 'Basic Difficulty Charts', 'Daily Streak Trackers'],
      buttonText: 'Start Tracking Free',
      popular: false,
      variant: 'secondary'
    },
    {
      name: 'Pro',
      price: '$5',
      period: 'month',
      desc: 'Engineered for dedicated interview candidates.',
      features: ['Unlimited Problem Logs', 'Cloud Profile Backup', 'AI Study Assistant Suggestions', 'Advanced Analytics Page', 'Leaderboard Tiers & Badges'],
      buttonText: 'Go Pro Today',
      popular: true,
      variant: 'primary'
    },
    {
      name: 'Legend',
      price: '$12',
      period: 'month',
      desc: 'Maximum optimization for high-performers.',
      features: ['Everything in Pro', 'Priority Helpdesk Support', 'Custom PDF Profile Exports', 'Offline PWA Support', 'Milestone Celebrations'],
      buttonText: 'Become a Legend',
      popular: false,
      variant: 'ghost'
    }
  ];

  const handleStart = () => {
    if (currentUser) {
      navigate('/dashboard');
    } else {
      navigate('/signup');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 overflow-x-hidden selection:bg-indigo-500/30 relative">
      {/* Background ambient glow shapes */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 glass-panel py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Terminal className="text-white" size={20} />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            LeetTracker
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
            Sign In
          </Button>
          <Button variant="primary" size="sm" onClick={handleStart} icon={ArrowRight}>
            {currentUser ? 'Dashboard' : 'Get Started'}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold animate-pulse-glow">
            <Sparkles size={12} /> Introducing AI Study Assistant
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto">
            Master the Coding Interview with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              LeetTracker
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A beautiful, cloud-synced productivity dashboard designed to gamify, structure, and optimize your LeetCode journey.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button variant="primary" size="lg" onClick={handleStart} icon={ArrowRight} className="w-full sm:w-auto px-8 py-4">
            {currentUser ? 'Enter Dashboard' : 'Track Your Progress Now'}
          </Button>
          <Button variant="secondary" size="lg" onClick={() => navigate('/login')} icon={Play} className="w-full sm:w-auto px-8 py-4">
            Watch Live Demo
          </Button>
        </div>

        {/* Dashboard Preview mockup */}
        <div className="pt-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-5xl mx-auto">
          <div className="relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/5 bg-slate-900/50 p-2 backdrop-blur-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-purple-500/5 opacity-50 group-hover:opacity-80 transition-opacity"></div>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-slate-950/40">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs text-slate-500 font-medium ml-4 tracking-wider">app.leettracker.io/dashboard</span>
            </div>
            {/* Interactive Image or stylized card layout representation */}
            <div className="h-64 sm:h-96 w-full bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
              <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
                <Trophy size={48} className="text-indigo-400 animate-float" />
                <h3 className="text-2xl font-bold text-white">Visual Performance Centers</h3>
                <p className="text-slate-400 text-sm max-w-md">
                  Experience instantaneous dark/light modes, weekly solve heatmaps, daily difficulty stats, and custom targets.
                </p>
                <div className="flex gap-2">
                  <Badge variant="easy">Easy (15)</Badge>
                  <Badge variant="medium">Medium (45)</Badge>
                  <Badge variant="hard">Hard (10)</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineered for High-Performers
          </h2>
          <p className="text-slate-400">
            Features specifically built to organize candidate schedules, maintain streaks, and pass algorithmic technical tests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card key={idx} hoverGlow className="h-full bg-slate-900/40 relative">
                <CardContent className="p-8 space-y-4 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className={`p-4 w-fit rounded-2xl bg-gradient-to-tr ${feat.color} text-white shadow-lg`}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{feat.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900/20 border-y border-white/5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Unleash Career Breakthroughs
            </h2>
            <p className="text-slate-400">
              Hear from software engineers who scaled their preparation cycles and passed FAANG/SaaS interviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test, idx) => (
              <Card key={idx} hoverGlow className="bg-slate-900/30">
                <CardContent className="p-8 space-y-6">
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic text-base leading-relaxed">
                    "{test.comment}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img src={test.avatar} alt={test.name} className="w-12 h-12 rounded-full object-cover border border-white/10" />
                    <div>
                      <h4 className="font-bold text-white text-sm">{test.name}</h4>
                      <p className="text-xs text-indigo-400">{test.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Tiers Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Flexible Plans for Every Learner
          </h2>
          <p className="text-slate-400">
            Choose a plan that matches your preparation intensity and milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, idx) => (
            <Card 
              key={idx} 
              hoverGlow 
              className={`relative ${
                tier.popular 
                  ? 'border-indigo-500/50 shadow-indigo-500/10 shadow-2xl scale-105 z-10' 
                  : 'bg-slate-900/30'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2">
                  <Badge variant="indigo" size="sm">MOST POPULAR</Badge>
                </div>
              )}
              <CardContent className="p-8 space-y-6 flex flex-col justify-between h-full">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    <p className="text-slate-400 text-xs mt-1.5">{tier.desc}</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                    {tier.period && <span className="text-slate-500 text-xs font-semibold">/ {tier.period}</span>}
                  </div>
                  <ul className="space-y-3 pt-4 border-t border-white/5 text-sm text-slate-350">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6">
                  <Button 
                    variant={tier.variant} 
                    onClick={handleStart}
                    className="w-full"
                  >
                    {tier.buttonText}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-6 md:px-12 border-t border-white/5 text-center text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center">
              <Terminal className="text-indigo-400" size={16} />
            </div>
            <span className="font-bold text-slate-300">LeetTracker</span>
          </div>

          <p>© {new Date().getFullYear()} LeetTracker. All rights reserved. Created for competitive programmers.</p>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.82 1.102.82 2.222v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
