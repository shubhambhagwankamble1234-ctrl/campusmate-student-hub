import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Pause, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { StudyGoal } from '../types/campus';
import { PageHeader } from './PageHeader';

interface StudyPlannerPageProps {
  goals: StudyGoal[];
  onToggleGoal: (id: string) => void;
  onIncrementGoal: (id: string) => void;
  onAddGoal: (goal: StudyGoal) => void;
  onDeleteGoal: (id: string) => void;
}

export const StudyPlannerPage: React.FC<StudyPlannerPageProps> = ({
  goals,
  onToggleGoal,
  onIncrementGoal,
  onAddGoal,
  onDeleteGoal,
}) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [targetMinutes, setTargetMinutes] = useState('60');

  // Integrated Focus Timer state
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const totalDuration = mode === 'focus' ? 25 * 60 : 5 * 60;
  const timerProgress = 1 - secondsLeft / totalDuration;

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const switchTimerMode = (nextMode: 'focus' | 'break') => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(nextMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddGoal({
      id: `sg-${Date.now()}`,
      title: title.trim(),
      subject: subject.trim() || 'General Study',
      completedMinutes: 0,
      targetMinutes: Math.max(15, Number(targetMinutes) || 60),
      completed: false,
    });
    setTitle('');
    setSubject('');
  };

  const totalTarget = goals.reduce((acc, g) => acc + g.targetMinutes, 0);
  const totalCompleted = goals.reduce(
    (acc, g) => acc + (g.completed ? g.targetMinutes : Math.min(g.completedMinutes, g.targetMinutes)),
    0
  );
  const overallPct = totalTarget > 0 ? Math.round((totalCompleted / totalTarget) * 100) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Study Planner"
        description="Daily study milestones, progress tracking, and focused Pomodoro sessions."
        actions={
          <span className="font-mono-tabular text-xs text-[var(--cm-primary)]">
            Daily Completion: {overallPct}% ({(totalCompleted / 60).toFixed(1)} / {(totalTarget / 60).toFixed(1)} hrs)
          </span>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Focus Timer Card */}
        <section className="lg:col-span-5 cm-surface rounded-xl p-6 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between gap-2 mb-6">
            <h2 className="text-sm font-semibold text-[var(--cm-text)]">Focus Session</h2>
            <div className="flex items-center gap-1 p-1 h-8 rounded-lg bg-[var(--cm-surface-alt)] border border-[var(--cm-border)]">
              <button
                type="button"
                onClick={() => switchTimerMode('focus')}
                className={`px-2.5 h-6 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  mode === 'focus'
                    ? 'bg-[var(--cm-primary)] text-white dark:text-[#090A0F]'
                    : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
                }`}
              >
                25m Focus
              </button>
              <button
                type="button"
                onClick={() => switchTimerMode('break')}
                className={`px-2.5 h-6 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  mode === 'break'
                    ? 'bg-[var(--cm-primary)] text-white dark:text-[#090A0F]'
                    : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
                }`}
              >
                5m Break
              </button>
            </div>
          </div>

          {/* Circular Progress Ring */}
          <div className="relative w-48 h-48 flex items-center justify-center my-4">
            <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="var(--cm-border)"
                strokeWidth="5"
              />
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="var(--cm-primary)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 76}
                strokeDashoffset={2 * Math.PI * 76 * (1 - timerProgress)}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono-tabular text-4xl font-semibold text-[var(--cm-text)]">
                {mins}:{secs}
              </span>
              <span className="text-xs text-[var(--cm-muted)] mt-1 capitalize">
                {mode === 'focus' ? 'Deep Work' : 'Rest Interval'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 mt-4 w-full">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex-1 h-10 inline-flex items-center justify-center gap-2 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#090A0F] hover:opacity-90 transition-opacity cursor-pointer"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{running ? 'Pause' : 'Start Session'}</span>
            </button>
            <button
              type="button"
              onClick={resetTimer}
              aria-label="Reset focus timer"
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Daily Goals List + Quick Add — Flattened Divided List */}
        <section className="lg:col-span-7 cm-surface rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[var(--cm-text)]">Daily Study Goals</h2>
            <p className="text-xs text-[var(--cm-muted)] mt-0.5">
              Log 15-minute increments or check off completed blocks.
            </p>
          </div>

          <form onSubmit={handleAddGoal} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              required
              type="text"
              placeholder="New study goal..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="sm:col-span-5 h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Subject (e.g. CS-301)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="sm:col-span-3 h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
            />
            <input
              type="number"
              min="15"
              step="15"
              value={targetMinutes}
              onChange={(e) => setTargetMinutes(e.target.value)}
              aria-label="Target minutes"
              className="sm:col-span-2 h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular focus:border-[var(--cm-primary)] focus:outline-none"
            />
            <button
              type="submit"
              className="sm:col-span-2 h-9 inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-lg bg-[var(--cm-text)] text-[var(--cm-bg)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>

          {goals.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--cm-muted)]">
              No daily goals added yet. Create your first study block above.
            </div>
          ) : (
            <div className="divide-y divide-[var(--cm-border)]">
              {goals.map((goal) => {
                const pct = goal.completed
                  ? 100
                  : Math.min(100, Math.round((goal.completedMinutes / goal.targetMinutes) * 100));
                return (
                  <div key={goal.id} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleGoal(goal.id)}
                        className="flex items-start gap-3 text-left min-w-0 cursor-pointer"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 transition-colors ${
                            goal.completed ? 'text-[var(--cm-primary)]' : 'text-[var(--cm-muted)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium ${
                              goal.completed ? 'line-through text-[var(--cm-muted)]' : 'text-[var(--cm-text)]'
                            }`}
                          >
                            {goal.title}
                          </p>
                          <p className="text-xs text-[var(--cm-muted)] mt-0.5">{goal.subject}</p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono-tabular text-xs text-[var(--cm-text)]">
                          {goal.completed ? goal.targetMinutes : goal.completedMinutes}/{goal.targetMinutes}m
                        </span>
                        {!goal.completed && (
                          <button
                            type="button"
                            onClick={() => onIncrementGoal(goal.id)}
                            className="h-7 px-2 text-[11px] font-mono-tabular rounded-md border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-primary)] transition-colors cursor-pointer"
                          >
                            +15m
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteGoal(goal.id)}
                          aria-label={`Delete ${goal.title}`}
                          className="w-7 h-7 flex items-center justify-center rounded-md text-[var(--cm-muted)] hover:text-rose-500 hover:bg-[var(--cm-surface-alt)] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="h-1.5 w-full rounded-full bg-[var(--cm-surface-alt)] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-[var(--cm-primary)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
