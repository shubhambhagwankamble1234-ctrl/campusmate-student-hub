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
      subtext: todaySessions[0]
        ? `Next: ${todaySessions[0].courseCode} at ${todaySessions[0].startTime}`
        : 'No sessions today',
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
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.28, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Good morning, ${profile.firstName}.`}
        description="Make today productive."
        actions={
          <>
            <button
              type="button"
              onClick={() => onNavigate('study-planner')}
              className="inline-flex items-center gap-2 h-9 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
              <span>Start Focus Session</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="inline-flex items-center gap-2 h-9 px-3.5 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#090A0F] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Review Deadlines</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        }
      />

      {/* 4 Core KPI Statistics */}
      <section aria-label="Academic statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.button
            key={stat.label}
            type="button"
            onClick={() => onNavigate(stat.target)}
            {...cardMotion(0.03 * (idx + 1))}
            className="w-full cm-surface cm-surface-interactive rounded-xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-center justify-between w-full gap-2">
              <span className="text-xs font-medium text-[var(--cm-muted)]">{stat.label}</span>
              <span className="text-[11px] font-medium text-[var(--cm-primary)]">{stat.actionLabel}</span>
            </div>
            <div>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--cm-text)]">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--cm-muted)] mt-1.5 truncate">{stat.subtext}</p>
            </div>
          </motion.button>
        ))}
      </section>

      {/* Main Content Grid: Today's Timetable + Weekly Study Cadence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Today's Timetable */}
        <motion.section
          {...cardMotion(0.12)}
          className="lg:col-span-7 cm-surface rounded-xl p-5 sm:p-6 flex flex-col"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--cm-text)]">Today&apos;s Timetable</h2>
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
            <div className="divide-y divide-[var(--cm-border)]">
              {todaySessions.map((session) => (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onNavigate('timetable')}
                  className="w-full text-left py-3 first:pt-1 last:pb-1 px-2 -mx-2 rounded-lg hover:bg-[var(--cm-surface-alt)]/55 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 min-w-0">
                    <div className="font-mono-tabular text-xs text-[var(--cm-muted)] sm:w-24 shrink-0">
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

                  <div className="flex items-center gap-1.5 text-xs font-mono-tabular text-[var(--cm-text)] shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[var(--cm-primary)] shrink-0" />
                    <span>{session.room}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </motion.section>

        {/* Weekly Study Rhythm Chart */}
        <motion.section
          {...cardMotion(0.16)}
          className="lg:col-span-5 cm-surface rounded-xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <StudyRhythmChart />
        </motion.section>
      </div>

      {/* Second Row: Assignments + Study Planner + Campus Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Assignments Snapshot */}
        <motion.section
          {...cardMotion(0.2)}
          className="lg:col-span-5 cm-surface rounded-xl p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--cm-text)]">Assignments</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                Click any item to toggle completion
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
                          ? 'bg-[var(--cm-primary)] border-[var(--cm-primary)] text-white dark:text-[#090A0F]'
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
          {...cardMotion(0.24)}
          className="lg:col-span-4 cm-surface rounded-xl p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--cm-text)]">Study Planner</h2>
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
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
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
          {...cardMotion(0.28)}
          className="lg:col-span-3 cm-surface rounded-xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-sm font-semibold text-[var(--cm-text)]">Campus Events</h2>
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

            <div className="divide-y divide-[var(--cm-border)]">
              {events.slice(0, 3).map((evt) => (
                <div key={evt.id} className="py-3 first:pt-1 last:pb-1">
                  <p className="text-[11px] font-mono-tabular text-[var(--cm-primary)]">
                    {evt.category} · {evt.dateLabel}
                  </p>
                  <p className="text-xs font-medium text-[var(--cm-text)] mt-1 line-clamp-2">
                    {evt.title}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-1.5">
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

          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="mt-4 w-full h-9 inline-flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] transition-colors cursor-pointer"
          >
            <CalendarClock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
            <span>Browse All Events</span>
          </button>
        </motion.section>
      </div>
    </div>
  );
};
