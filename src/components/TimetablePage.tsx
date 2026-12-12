import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Clock, MapPin, Plus, Search, User, X } from 'lucide-react';
import { DAYS_ORDER } from '../data/sampleData';
import type { DayOfWeek, TimetableSession } from '../types/campus';
import { PageHeader } from './PageHeader';

interface TimetablePageProps {
  sessions: TimetableSession[];
  onAddSession: (session: TimetableSession) => void;
}

export const TimetablePage: React.FC<TimetablePageProps> = ({ sessions, onAddSession }) => {
  const [selectedDay, setSelectedDay] = useState<'ALL' | DayOfWeek>('ALL');
  const [query, setQuery] = useState('');
  const [activeSession, setActiveSession] = useState<TimetableSession | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [formState, setFormState] = useState<{
    day: DayOfWeek;
    courseCode: string;
    title: string;
    instructor: string;
    room: string;
    startTime: string;
    endTime: string;
    type: TimetableSession['type'];
  }>({
    day: 'Mon',
    courseCode: '',
    title: '',
    instructor: '',
    room: '',
    startTime: '11:00',
    endTime: '12:15',
    type: 'Lecture',
  });

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter((s) => {
      const dayMatch = selectedDay === 'ALL' || s.day === selectedDay;
      const textMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.courseCode.toLowerCase().includes(q) ||
        s.room.toLowerCase().includes(q) ||
        s.instructor.toLowerCase().includes(q);
      return dayMatch && textMatch;
    });
  }, [sessions, selectedDay, query]);

  const daysToRender = selectedDay === 'ALL' ? DAYS_ORDER : [selectedDay];

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title.trim() || !formState.courseCode.trim()) return;
    onAddSession({
      id: `tt-${Date.now()}`,
      day: formState.day,
      courseCode: formState.courseCode.trim().toUpperCase(),
      title: formState.title.trim(),
      instructor: formState.instructor.trim() || 'Department Faculty',
      room: formState.room.trim() || 'TBA',
      startTime: formState.startTime,
      endTime: formState.endTime,
      type: formState.type,
      attendanceRate: 100,
      notes: 'Added to personal weekly schedule.',
    });
    setAddModalOpen(false);
    setFormState({
      day: 'Mon',
      courseCode: '',
      title: '',
      instructor: '',
      room: '',
      startTime: '11:00',
      endTime: '12:15',
      type: 'Lecture',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Timetable"
        description="Semester VI class schedule, room allocations, and attendance records."
        actions={
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Class</span>
          </button>
        }
      />

      {/* Minimal Underline Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--cm-border)]">
        <div className="flex items-center gap-5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setSelectedDay('ALL')}
            className={`pb-2.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px ${
              selectedDay === 'ALL'
                ? 'border-[var(--cm-primary)] text-[var(--cm-primary)] font-medium'
                : 'border-transparent text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
            }`}
          >
            Full Week
          </button>
          {DAYS_ORDER.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`pb-2.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px ${
                selectedDay === day
                  ? 'border-[var(--cm-primary)] text-[var(--cm-primary)] font-medium'
                  : 'border-transparent text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 pb-2">
          <Search className="w-3.5 h-3.5 text-[var(--cm-muted)] absolute left-3 top-[10px] pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter classes or rooms..."
            className="w-full h-8 pl-8 pr-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Schedule Grid */}
      {filteredSessions.length === 0 ? (
        <div className="cm-surface rounded-xl p-12 text-center">
          <Calendar className="w-7 h-7 text-[var(--cm-muted)] mx-auto mb-3" />
          <p className="text-sm font-medium text-[var(--cm-text)]">No matching classes found</p>
          <p className="text-xs text-[var(--cm-muted)] mt-1">
            Adjust your day filter or search query to inspect your weekly timetable.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDay('ALL');
              setQuery('');
            }}
            className="mt-4 h-8 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-text)] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-6 ${
            selectedDay === 'ALL' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          {daysToRender.map((day) => {
            const dayItems = filteredSessions
              .filter((s) => s.day === day)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));

            const isToday = day === 'Mon';

            return (
              <section key={day} className="flex flex-col space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-[var(--cm-border)]">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-[var(--cm-text)]">{day}</h2>
                    {isToday && (
                      <span className="text-[11px] font-medium text-[var(--cm-primary)]">Today</span>
                    )}
                  </div>
                  <span className="font-mono-tabular text-xs text-[var(--cm-muted)]">
                    {dayItems.length} {dayItems.length === 1 ? 'session' : 'sessions'}
                  </span>
                </div>

                {dayItems.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[var(--cm-border)] py-8 text-center text-xs text-[var(--cm-muted)]">
                    No classes scheduled.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {dayItems.map((session) => (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() => setActiveSession(session)}
                        className="w-full text-left p-4 rounded-xl cm-surface cm-surface-interactive cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular text-[var(--cm-muted)]">
                          <span>
                            {session.startTime} – {session.endTime}
                          </span>
                          <span className="text-[var(--cm-text)]">{session.room}</span>
                        </div>
                        <p className="text-sm font-medium text-[var(--cm-text)] mt-1.5">
                          {session.title}
                        </p>
                        <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                          {session.courseCode} · {session.type} · {session.instructor}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Session Detail Modal */}
      <AnimatePresence>
        {activeSession && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSession(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-mono-tabular text-xs text-[var(--cm-primary)]">
                    {activeSession.courseCode} · {activeSession.type}
                  </p>
                  <h3 className="text-lg font-semibold text-[var(--cm-text)] mt-1">
                    {activeSession.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSession(null)}
                  aria-label="Close session details"
                  className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 py-4 border-y border-[var(--cm-border)] text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)] inline-flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" /> Timing
                  </span>
                  <span className="font-mono-tabular text-[var(--cm-text)]">
                    {activeSession.day} · {activeSession.startTime} – {activeSession.endTime}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)] inline-flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" /> Classroom
                  </span>
                  <span className="font-mono-tabular text-[var(--cm-text)]">{activeSession.room}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)] inline-flex items-center gap-2">
                    <User className="w-3.5 h-3.5" /> Instructor
                  </span>
                  <span className="text-[var(--cm-text)]">{activeSession.instructor}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)]">Course Attendance</span>
                  <span className="font-mono-tabular text-[var(--cm-primary)] font-semibold">
                    {activeSession.attendanceRate}%
                  </span>
                </div>
              </div>

              {activeSession.notes && (
                <p className="text-xs text-[var(--cm-muted)] mt-4 leading-relaxed">
                  {activeSession.notes}
                </p>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Class Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleCreateSession}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--cm-text)]">Add Timetable Session</h3>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Day</label>
                  <select
                    value={formState.day}
                    onChange={(e) => setFormState({ ...formState, day: e.target.value as DayOfWeek })}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  >
                    {DAYS_ORDER.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Type</label>
                  <select
                    value={formState.type}
                    onChange={(e) =>
                      setFormState({ ...formState, type: e.target.value as TimetableSession['type'] })
                    }
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  >
                    <option value="Lecture">Lecture</option>
                    <option value="Lab">Lab</option>
                    <option value="Studio">Studio</option>
                    <option value="Seminar">Seminar</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Course Code</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. CS-312"
                    value={formState.courseCode}
                    onChange={(e) => setFormState({ ...formState, courseCode: e.target.value })}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Room</label>
                  <input
                    type="text"
                    placeholder="e.g. LH-302"
                    value={formState.room}
                    onChange={(e) => setFormState({ ...formState, room: e.target.value })}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Course Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Cloud Native Architecture"
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Start Time</label>
                  <input
                    type="time"
                    value={formState.startTime}
                    onChange={(e) => setFormState({ ...formState, startTime: e.target.value })}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">End Time</label>
                  <input
                    type="time"
                    value={formState.endTime}
                    onChange={(e) => setFormState({ ...formState, endTime: e.target.value })}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Instructor</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. P. Sharma"
                  value={formState.instructor}
                  onChange={(e) => setFormState({ ...formState, instructor: e.target.value })}
                  className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="h-9 px-4 text-xs font-medium rounded-lg border border-[var(--cm-border)] text-[var(--cm-muted)] hover:text-[var(--cm-text)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors cursor-pointer"
                >
                  Save Class
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
