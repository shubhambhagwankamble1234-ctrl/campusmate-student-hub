import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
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
import { InteractiveHover } from './InteractiveHover';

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
      subtext: 'Across all enrolled courses',
      actionLabel: 'Timetable',
      target: 'timetable' as WorkspacePage,
    },
    {
      label: 'Pending Assignments',
      value: String(pendingCount),
      subtext: overdueCount > 0 ? `${overdueCount} overdue · Prioritize today` : 'All deadlines on track',
      actionLabel: 'Assignments',
      target: 'assignments' as WorkspacePage,
    },
    {
      label: 'Upcoming Classes',
      value: String(todaySessions.length),
      subtext: todaySessions[0] ? `Next: ${todaySessions[0].courseCode} at ${todaySessions[0].startTime}` : 'No sessions today',
      actionLabel: 'Schedule',
      target: 'timetable' as WorkspacePage,
    },
    {
      label: 'Study Goals',
      value: `${goalCompletionPct}%`,
      subtext: `${(completedGoalMins / 60).toFixed(1)} / ${(totalGoalMins / 60).toFixed(1)} hrs today`,
      actionLabel: 'Planner',
      target: 'study-planner' as WorkspacePage,
    },
  ];

  const cardMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="space-y-8">
      {/* Editorial Welcome Header */}
      <motion.section
        {...cardMotion(0)}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--cm-border)]"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--cm-text)] text-balance">
            Good morning, {profile.firstName}.
          </h1>
          <p className="text-sm sm:text-base text-[var(--cm-muted)] mt-1.5">
            Make today productive.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <InteractiveHover variant="cta" cursorLabel="OPEN">
            <button
              type="button"
              onClick={() => onNavigate('study-planner')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
              <span>Start Focus Session</span>
            </button>
          </InteractiveHover>
          <InteractiveHover variant="cta" cursorLabel="VIEW">
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#08090D] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Review Deadlines</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </InteractiveHover>
        </div>
      </motion.section>

      {/* 4 Core KPI Statistics */}
      <section aria-label="Academic statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <InteractiveHover key={stat.label} variant="card" cursorLabel="OPEN" radiusClassName="rounded-xl">
            <motion.button
              type="button"
              onClick={() => onNavigate(stat.target)}
              {...cardMotion(0.04 * (idx + 1))}
              className="w-full h-full cm-surface rounded-xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-medium text-[var(--cm-muted)]">{stat.label}</span>
                <span className="text-[11px] font-medium text-[var(--cm-primary)]">{stat.actionLabel}</span>
              </div>
              <div>
                <p className="font-mono-tabular text-3xl font-semibold tracking-tight text-[var(--cm-text)]">
                  {stat.value}
                </p>
                <p className="text-xs text-[var(--cm-muted)] mt-1.5 truncate">{stat.subtext}</p>
              </div>
            </motion.button>
          </InteractiveHover>
        ))}
      </section>

      {/* Main Content Grid: Today's Timetable + Study Cadence & Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Timetable */}
        <motion.section
          {...cardMotion(0.16)}
          className="lg:col-span-7 cm-surface rounded-2xl p-6 flex flex-col"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[var(--cm-text)]">Today&apos;s Timetable</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                Monday Schedule · {todaySessions.length} sessions
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('timetable')}
              className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Full week</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {todaySessions.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--cm-muted)]">
              No lectures scheduled for today.
            </div>
          ) : (
            <div className="space-y-2">
              {todaySessions.map((session) => (
                <InteractiveHover key={session.id} variant="nav" cursorLabel="VIEW">
                  <button
                    type="button"
                    onClick={() => onNavigate('timetable')}
                    className="w-full text-left px-3 py-3 rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface-alt)]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <div className="font-mono-tabular text-xs text-[var(--cm-muted)] w-24 shrink-0">
                        {session.startTime} – {session.endTime}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[var(--cm-text)] truncate">
                          {session.title}
                        </p>
                        <p className="text-xs text-[var(--cm-muted)] mt-0.5 truncate">
                          {session.courseCode} · {session.type} · {session.instructor}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono-tabular text-[var(--cm-text)] shrink-0 pl-28 sm:pl-0">
                      <MapPin className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
                      <span>{session.room}</span>
                    </div>
                  </button>
                </InteractiveHover>
              ))}
            </div>
          )}
        </motion.section>

        {/* Weekly Study Rhythm Chart */}
        <motion.section
          {...cardMotion(0.2)}
          className="lg:col-span-5 cm-surface rounded-2xl p-6 flex flex-col justify-between"
        >
          <StudyRhythmChart />
        </motion.section>
      </div>

      {/* Second Row: Assignments + Study Planner + Campus Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Assignments Snapshot */}
        <motion.section
          {...cardMotion(0.24)}
          className="lg:col-span-5 cm-surface rounded-2xl p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[var(--cm-text)]">Assignments</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                Click any item to toggle submission
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[var(--cm-border)]">
            {assignments.slice(0, 4).map((item) => {
              const isDone = item.status === 'completed';
              const isOverdue = item.status === 'overdue';
              return (
                <div key={item.id} className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleAssignment(item.id)}
                    aria-label={`Mark ${item.title} as ${isDone ? 'pending' : 'completed'}`}
                    className="flex items-start gap-3 text-left min-w-0 flex-1 group cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-[var(--cm-primary)] border-[var(--cm-primary)] text-white dark:text-[#08090D]'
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
                          : 'text-[var(--cm-primary)]'
                    }`}
                  >
                    {isDone ? 'Completed' : isOverdue ? 'Overdue' : 'Pending'}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Study Planner Goals */}
        <motion.section
          {...cardMotion(0.28)}
          className="lg:col-span-4 cm-surface rounded-2xl p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[var(--cm-text)]">Study Planner</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                Daily goal progress
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('study-planner')}
              className="text-xs font-medium text-[var(--cm-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {studyGoals.slice(0, 3).map((goal) => {
              const pct = goal.completed
                ? 100
                : Math.min(100, Math.round((goal.completedMinutes / goal.targetMinutes) * 100));
              return (
                <div key={goal.id} className="space-y-2">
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

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono-tabular text-[11px] text-[var(--cm-muted)]">
                        {pct}%
                      </span>
                      {!goal.completed && (
                        <button
                          type="button"
                          onClick={() => onIncrementStudyGoal(goal.id)}
                          aria-label={`Log 15 minutes for ${goal.title}`}
                          className="p-1 rounded border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-muted)] hover:text-[var(--cm-primary)] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--cm-surface-alt)] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[var(--cm-primary)]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Campus Events Snapshot */}
        <motion.section
          {...cardMotion(0.32)}
          className="lg:col-span-3 cm-surface rounded-2xl p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-base font-semibold text-[var(--cm-text)]">Campus Events</h2>
                <p className="text-xs text-[var(--cm-muted)] mt-0.5">Upcoming activities</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="text-xs font-medium text-[var(--cm-primary)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore
              </button>
            </div>

            <div className="space-y-3">
              {events.slice(0, 3).map((evt) => (
                <InteractiveHover key={evt.id} variant="nav" cursorLabel="EXPLORE">
                  <div className="p-3 rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface-alt)]/30">
                    <p className="text-[11px] font-mono-tabular text-[var(--cm-primary)]">
                      {evt.category} · {evt.dateLabel}
                    </p>
                    <p className="text-xs font-medium text-[var(--cm-text)] mt-1 line-clamp-2">
                      {evt.title}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-2">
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
                </InteractiveHover>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] transition-colors cursor-pointer"
          >
            <CalendarClock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
            <span>Browse All Events</span>
          </button>
        </motion.section>
      </div>
    </div>
  );
};
