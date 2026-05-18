import React, { useState, useMemo } from 'react';
import { Bookmark, BookmarkCheck, Plus, X, Star, Clock, AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useUtilHooks';
import { useProblems } from '../context/ProblemContext';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';
import Card, { CardHeader, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';

const PRIORITY_CONFIG = {
  high: { label: 'High', color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20', icon: AlertCircle, variant: 'hard' },
  medium: { label: 'Medium', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', icon: Clock, variant: 'medium' },
  low: { label: 'Low', color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', icon: Star, variant: 'easy' },
};

const RevisionList = () => {
  const { problems } = useProblems();
  const [revisions, setRevisions] = useLocalStorage('leetcode-revisions', []);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [form, setForm] = useState({
    problemId: '',
    problemName: '',
    topic: '',
    difficulty: 'Easy',
    priority: 'medium',
    notes: '',
  });

  const addRevision = () => {
    if (!form.problemName.trim()) return;
    const newRevision = {
      id: uuidv4(),
      ...form,
      createdAt: new Date().toISOString(),
      completed: false,
      completedAt: null,
    };
    setRevisions(prev => [newRevision, ...prev]);
    setForm({ problemId: '', problemName: '', topic: '', difficulty: 'Easy', priority: 'medium', notes: '' });
    setShowAddForm(false);
  };

  const toggleComplete = (id) => {
    setRevisions(prev => prev.map(r => 
      r.id === id ? { ...r, completed: !r.completed, completedAt: !r.completed ? new Date().toISOString() : null } : r
    ));
  };

  const removeRevision = (id) => {
    setRevisions(prev => prev.filter(r => r.id !== id));
  };

  const updatePriority = (id, priority) => {
    setRevisions(prev => prev.map(r => r.id === id ? { ...r, priority } : r));
  };

  const addFromExisting = (problem) => {
    // Check if already in revision list
    if (revisions.some(r => r.problemName.toLowerCase() === problem.name.toLowerCase())) return;
    const newRevision = {
      id: uuidv4(),
      problemId: problem.id,
      problemName: problem.name,
      topic: problem.topic,
      difficulty: problem.difficulty,
      priority: 'medium',
      notes: '',
      createdAt: new Date().toISOString(),
      completed: false,
      completedAt: null,
    };
    setRevisions(prev => [newRevision, ...prev]);
  };

  const filteredRevisions = useMemo(() => {
    let result = revisions;
    if (searchTerm) {
      result = result.filter(r => r.problemName.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (filterPriority !== 'all') {
      result = result.filter(r => r.priority === filterPriority);
    }
    if (filterStatus === 'pending') {
      result = result.filter(r => !r.completed);
    } else if (filterStatus === 'done') {
      result = result.filter(r => r.completed);
    }
    return result;
  }, [revisions, searchTerm, filterPriority, filterStatus]);

  const pendingCount = revisions.filter(r => !r.completed).length;
  const completedCount = revisions.filter(r => r.completed).length;

  const getDiffVariant = (diff) => {
    switch (diff) {
      case 'Easy': return 'easy';
      case 'Medium': return 'medium';
      case 'Hard': return 'hard';
      default: return 'slate';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-4xl font-bold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Revision List
          </h2>
          <p className="text-slate-400 text-lg flex items-center gap-3">
            Bookmark problems for revision later.
            <Badge variant="indigo">{pendingCount} pending</Badge>
            <Badge variant="easy">{completedCount} done</Badge>
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          variant="primary"
          icon={Plus}
        >
          Add to Revision
        </Button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <Card hoverGlow className="animate-in fade-in slide-in-from-top-2 duration-300">
          <CardContent className="space-y-6">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Bookmark size={18} className="text-indigo-400" /> Add Problem for Revision
            </h3>

            {/* Quick add from existing problems */}
            {problems.length > 0 && (
              <div className="mb-4">
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">Quick Add from Solved Problems</p>
                <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto custom-scrollbar">
                  {problems
                    .filter(p => !revisions.some(r => r.problemName.toLowerCase() === p.name.toLowerCase()))
                    .slice(0, 10)
                    .map(p => (
                      <button
                        key={p.id}
                        onClick={() => addFromExisting(p)}
                        className="text-xs px-2.5 py-1 bg-slate-900 text-slate-350 rounded-lg border border-slate-800 hover:border-indigo-500/35 hover:bg-indigo-500/10 hover:text-indigo-300 transition-all font-medium"
                      >
                        + {p.name}
                      </button>
                    ))}
                </div>
              </div>
            )}

            <div className="border-t border-white/5 pt-4 space-y-4">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Or Add Manually</p>
              <Input
                placeholder="Problem Name"
                value={form.problemName}
                onChange={(e) => setForm(prev => ({ ...prev, problemName: e.target.value }))}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  placeholder="Topic"
                  value={form.topic}
                  onChange={(e) => setForm(prev => ({ ...prev, topic: e.target.value }))}
                />
                <Select
                  value={form.difficulty}
                  onChange={(e) => setForm(prev => ({ ...prev, difficulty: e.target.value }))}
                >
                  <option value="Easy">🟢 Easy</option>
                  <option value="Medium">🟡 Medium</option>
                  <option value="Hard">🔴 Hard</option>
                </Select>
                <Select
                  value={form.priority}
                  onChange={(e) => setForm(prev => ({ ...prev, priority: e.target.value }))}
                >
                  <option value="high">🔴 High Priority</option>
                  <option value="medium">🟡 Medium Priority</option>
                  <option value="low">🟢 Low Priority</option>
                </Select>
              </div>
              <Textarea
                placeholder="Notes (optional)"
                value={form.notes}
                onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                rows={2}
              />
              <div className="flex gap-3 justify-end">
                <Button variant="ghost" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={addRevision}
                  disabled={!form.problemName.trim()}
                >
                  Add to List
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="glass-card rounded-2xl p-4 border-white/5 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Input
            placeholder="Search revision list..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <Select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            wrapperClassName="w-36"
          >
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Select>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            wrapperClassName="w-36"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="done">Completed</option>
          </Select>
        </div>
      </div>

      {/* Revision Items */}
      <Card hoverGlow>
        <CardHeader divider>
          <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <BookmarkCheck size={18} className="text-indigo-400" />
            </div>
            Bookmarked ({filteredRevisions.length})
          </h3>
        </CardHeader>

        <div className="divide-y divide-white/5 max-h-[600px] overflow-y-auto custom-scrollbar">
          {filteredRevisions.length === 0 ? (
            <EmptyState
              title="No revisions yet"
              description="Add problems to your revision list or select quick-add items to review them later."
              icon={Bookmark}
            />
          ) : (
            filteredRevisions.map((revision) => {
              const PriorityIcon = PRIORITY_CONFIG[revision.priority]?.icon || Star;
              const priorityStyle = PRIORITY_CONFIG[revision.priority] || PRIORITY_CONFIG.medium;

              return (
                <div 
                  key={revision.id} 
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 hover:bg-slate-800/40 transition-all duration-200 group ${
                    revision.completed ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3 sm:mb-0">
                    <button
                      onClick={() => toggleComplete(revision.id)}
                      className={`mt-1 p-1.5 rounded-lg border transition-all shrink-0 ${
                        revision.completed 
                          ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' 
                          : 'bg-slate-900/50 border-slate-700 text-slate-500 hover:text-indigo-400 hover:border-indigo-500/30'
                      }`}
                      title={revision.completed ? "Mark pending" : "Mark completed"}
                    >
                      <CheckCircle2 size={16} />
                    </button>
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span className={`font-semibold text-lg group-hover:text-indigo-300 transition-colors ${
                        revision.completed ? 'line-through text-slate-500' : 'text-slate-100'
                      }`}>
                        {revision.problemName}
                      </span>
                      <div className="flex items-center gap-3 flex-wrap">
                        {revision.topic && (
                          <Badge variant="slate" size="sm">
                            {revision.topic}
                          </Badge>
                        )}
                        <Badge variant={getDiffVariant(revision.difficulty)} size="sm">
                          {revision.difficulty}
                        </Badge>
                        <Badge variant={priorityStyle.variant} size="sm" icon={PriorityIcon}>
                          {priorityStyle.label}
                        </Badge>
                        <span className="text-[10px] text-slate-500">
                          Added {format(new Date(revision.createdAt), 'MMM dd')}
                        </span>
                      </div>
                      {revision.notes && (
                        <p className="text-xs text-slate-500 mt-1 italic">"{revision.notes}"</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:opacity-0 group-hover:opacity-100 transition-opacity ml-10 sm:ml-0">
                    {/* Priority quick change */}
                    <Select
                      value={revision.priority}
                      onChange={(e) => updatePriority(revision.id, e.target.value)}
                      className="!py-1.5 !px-2 !pr-8 text-[10px]"
                      wrapperClassName="!w-24"
                    >
                      <option value="high">🔴 High</option>
                      <option value="medium">🟡 Med</option>
                      <option value="low">🟢 Low</option>
                    </Select>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Trash2}
                      onClick={() => removeRevision(revision.id)}
                      className="text-slate-500 hover:!text-rose-400 hover:bg-rose-500/10 p-2"
                      title="Delete bookmark"
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
};

export default RevisionList;
