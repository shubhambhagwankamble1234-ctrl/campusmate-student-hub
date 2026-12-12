import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Plus,
} from 'lucide-react';
import type {
  AssignmentItem,
  CampusEvent,
  StudyGoal,
  TimetableSession,
  UserProfile,
  WorkspacePage,
} from '../types/campus';
import { StudyRhythmChart } from './StudyRhythmChart';
import { PageHeader } from './PageHeader';

interface DashboardOverviewProps {
  profile: UserProfile;
  timetable: TimetableSession[];
  assignments: AssignmentItem[];
  events: CampusEvent[];
  studyGoals: StudyGoal[];
  onNavigate: (page: WorkspacePage) => void;
  onToggleAssignment: (id: string) => void;
  onToggleEventRegistration: (id: string) => void;
  onToggleStudyGoal: (id: string) => void;
  onIncrementStudyGoal: (id: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  profile,
  timetable,
  assignments,
  events,
  studyGoals,
  onNavigate,
  onToggleAssignment,
  onToggleEventRegistration,
  onToggleStudyGoal,
  onIncrementStudyGoal,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const todaySessions = timetable.filter((s) => s.day === 'Mon');
  const pendingCount = assignments.filter((a) => a.status !== 'completed').length;
  const overdueCount = assignments.filter((a) => a.status === 'overdue').length;
  const avgAttendance = timetable.length
    ? (timetable.reduce((acc, s) => acc + s.attendanceRate, 0) / timetable.length).toFixed(1)
    : '0.0';

  const totalGoalMins = studyGoals.reduce((acc, g) => acc + g.targetMinutes, 0);
  const completedGoalMins = studyGoals.reduce(
    (acc, g) => acc + (g.completed ? g.targetMinutes : Math.min(g.completedMinutes, g.targetMinutes)),
    0
  );
  const goalCompletionPct = totalGoalMins > 0 ? Math.round((completedGoalMins / totalGoalMins) * 100) : 0;

  const stats = [
    {
      label: 'Attendance',
      value: `${avgAttendance}%`,
      subtext: 'Term average',
      highlight: false,
      target: 'timetable' as WorkspacePage,
    },
    {
      label: 'Pending Tasks',
      value: String(pendingCount),
      subtext: overdueCount > 0 ? `${overdueCount} overdue` : 'On schedule',
      highlight: overdueCount > 0,
      target: 'assignments' as WorkspacePage,
    },
    {
      label: 'Classes Today',
      value: String(todaySessions.length),
      subtext: todaySessions[0] ? `Next at ${todaySessions[0].startTime}` : 'No classes',
      highlight: false,
      target: 'timetable' as WorkspacePage,
    },
    {
      label: 'Study Goals',
      value: `${goalCompletionPct}%`,
      subtext: `${(completedGoalMins / 60).toFixed(1)} / ${(totalGoalMins / 60).toFixed(1)} hrs`,
      highlight: false,
      target: 'study-planner' as WorkspacePage,
    },
  ];

  const sectionMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.24, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Good morning, ${profile.firstName}.`}
        description={`Monday · ${todaySessions.length} classes scheduled`}
        actions={
          <>
            <button
              type="button"
              onClick={() => onNavigate('study-planner')}
              className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
              <span>Focus Session</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Review Deadlines</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        }
      />

      {/* Unified Horizontal 4-Metric Strip */}
      <motion.section
        aria-label="Academic statistics"
        {...sectionMotion(0.04)}
        className="rounded-xl border border-[var(--cm-border)] bg-[var(--cm-border)] grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden"
      >
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => onNavigate(stat.target)}
            className="bg-[var(--cm-surface)] p-4 sm:p-5 text-left hover:bg-[var(--cm-surface-alt)]/55 transition-colors cursor-pointer"
          >
            <p className="text-xs text-[var(--cm-muted)]">{stat.label}</p>
            <div className="flex items-baseline justify-between gap-2 mt-1.5">
              <span
                className={`font-mono-tabular text-2xl font-semibold tracking-tight ${
                  stat.highlight ? 'text-[var(--cm-primary)]' : 'text-[var(--cm-text)]'
                }`}
              >
                {stat.value}
              </span>
              <span
                className={`text-xs truncate ${
                  stat.highlight ? 'text-[var(--cm-primary)] font-medium' : 'text-[var(--cm-muted)]'
                }`}
              >
                {stat.subtext}
              </span>
            </div>
          </button>
        ))}
      </motion.section>

      {/* Primary Focus Row: Today's Schedule + Pending Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.section
          {...sectionMotion(0.08)}
          className="lg:col-span-7 cm-surface rounded-xl p-5 flex flex-col"
        >
          <div className="flex items-center justify-between gap-4 mb-3">
            <h2 className="text-sm font-semibold text-[var(--cm-text)]">Today&apos;s Timetable</h2>
            <button
              type="button"
              onClick={() => onNavigate('timetable')}
              className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Full week</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {todaySessions.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--cm-muted)]">
              No lectures scheduled for today.
            </div>
          ) : (
            <div className="divide-y divide-[var(--cm-border)]">
              {todaySessions.map((session) => (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onNavigate('timetable')}
                  className="w-full text-left py-3 first:pt-1.5 last:pb-1 px-2 -mx-2 rounded-lg hover:bg-[var(--cm-surface-alt)]/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 min-w-0">
                    <span className="font-mono-tabular text-xs text-[var(--cm-muted)] sm:w-24 shrink-0">
                      {session.startTime} – {session.endTime}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--cm-text)] truncate">
                        {session.title}
                      </p>
                      <p className="text-xs text-[var(--cm-muted)] truncate">
                        {session.courseCode} · {session.instructor}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs text-[var(--cm-muted)] shrink-0">
                    {session.room}
                  </span>
                </button>
              ))}
            </div>
          )}
        </motion.section>

        <motion.section
          {...sectionMotion(0.12)}
          className="lg:col-span-5 cm-surface rounded-xl p-5 flex flex-col"
        >
          <div className="flex items-center justify-between gap-4 mb-3">
            <h2 className="text-sm font-semibold text-[var(--cm-text)]">Assignments</h2>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View all</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="divide-y divide-[var(--cm-border)]">
            {assignments.slice(0, 4).map((item) => {
              const isDone = item.status === 'completed';
              const isOverdue = item.status === 'overdue';
              return (
                <div key={item.id} className="py-3 first:pt-1.5 last:pb-1 flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleAssignment(item.id)}
                    aria-label={`Mark ${item.title} as ${isDone ? 'pending' : 'completed'}`}
                    className="flex items-start gap-3 text-left min-w-0 flex-1 group cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-[var(--cm-primary)] border-[var(--cm-primary)] text-white dark:text-[#111111]'
                          : 'border-[var(--cm-border-strong)] group-hover:border-[var(--cm-primary)]'
                      }`}
                    >
                      {isDone && <Check className="w-3 h-3" strokeWidth={2.5} />}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          isDone ? 'line-through text-[var(--cm-muted)]' : 'text-[var(--cm-text)]'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--cm-muted)] mt-0.5 truncate">
                        {item.subject} · {item.dueLabel}
                      </p>
                    </div>
                  </button>

                  <span
                    className={`text-[11px] font-medium shrink-0 ${
                      isDone
                        ? 'text-emerald-500'
                        : isOverdue
                          ? 'text-rose-500'
                          : 'text-[var(--cm-muted)]'
                    }`}
                  >
                    {isDone ? 'Done' : isOverdue ? 'Overdue' : 'Pending'}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* Secondary Row: Weekly Cadence + Study Goals + Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.section
          {...sectionMotion(0.16)}
          className="lg:col-span-5 cm-surface rounded-xl p-5 flex flex-col justify-between"
        >
          <StudyRhythmChart />
        </motion.section>

        <motion.section
          {...sectionMotion(0.2)}
          className="lg:col-span-4 cm-surface rounded-xl p-5"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-sm font-semibold text-[var(--cm-text)]">Study Goals</h2>
            <button
              type="button"
              onClick={() => onNavigate('study-planner')}
              className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Planner</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3.5">
            {studyGoals.slice(0, 3).map((goal) => {
              const pct = goal.completed
                ? 100
                : Math.min(100, Math.round((goal.completedMinutes / goal.targetMinutes) * 100));
              return (
                <div key={goal.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleStudyGoal(goal.id)}
                      className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          goal.completed ? 'text-[var(--cm-primary)]' : 'text-[var(--cm-muted)]/60'
                        }`}
                      />
                      <span
                        className={`text-xs font-medium truncate ${
                          goal.completed ? 'line-through text-[var(--cm-muted)]' : 'text-[var(--cm-text)]'
                        }`}
                      >
                        {goal.title}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono-tabular text-[11px] text-[var(--cm-muted)]">
                        {pct}%
                      </span>
                      {!goal.completed && (
                        <button
                          type="button"
                          onClick={() => onIncrementStudyGoal(goal.id)}
                          aria-label={`Log 15 minutes for ${goal.title}`}
                          className="p-0.5 rounded text-[var(--cm-muted)] hover:text-[var(--cm-primary)] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="h-1 w-full rounded-full bg-[var(--cm-surface-alt)] overflow-hidden">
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
        </motion.section>

        <motion.section
          {...sectionMotion(0.24)}
          className="lg:col-span-3 cm-surface rounded-xl p-5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-sm font-semibold text-[var(--cm-text)]">Campus Events</h2>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View all</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="divide-y divide-[var(--cm-border)]">
              {events.slice(0, 3).map((evt) => (
                <div key={evt.id} className="py-2.5 first:pt-1 last:pb-1">
                  <p className="text-[11px] font-mono-tabular text-[var(--cm-muted)]">
                    {evt.dateLabel} · {evt.category}
                  </p>
                  <p className="text-xs font-medium text-[var(--cm-text)] mt-0.5 line-clamp-1">
                    {evt.title}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <span className="text-[11px] text-[var(--cm-muted)] truncate">{evt.venue}</span>
                    <button
                      type="button"
                      onClick={() => onToggleEventRegistration(evt.id)}
                      className={`text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                        evt.registered
                          ? 'text-emerald-500'
                          : 'text-[var(--cm-primary)] hover:underline'
                      }`}
                    >
                      {evt.registered ? 'Registered' : 'RSVP'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
