import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckSquare, Plus, Search, Trash2, X } from 'lucide-react';
import type { AssignmentItem, AssignmentStatus } from '../types/campus';
import { InteractiveHover } from './InteractiveHover';

interface AssignmentsPageProps {
  assignments: AssignmentItem[];
  onToggleAssignment: (id: string) => void;
  onAddAssignment: (item: AssignmentItem) => void;
  onDeleteAssignment: (id: string) => void;
}

export const AssignmentsPage: React.FC<AssignmentsPageProps> = ({
  assignments,
  onToggleAssignment,
  onAddAssignment,
  onDeleteAssignment,
}) => {
  const [filter, setFilter] = useState<'all' | AssignmentStatus>('all');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('2026-12-16');
  const [priority, setPriority] = useState<AssignmentItem['priority']>('Medium');
  const [estimatedHours, setEstimatedHours] = useState('3');

  const counts = useMemo(
    () => ({
      all: assignments.length,
      pending: assignments.filter((a) => a.status === 'pending').length,
      completed: assignments.filter((a) => a.status === 'completed').length,
      overdue: assignments.filter((a) => a.status === 'overdue').length,
    }),
    [assignments]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assignments.filter((a) => {
      const statusOk = filter === 'all' || a.status === filter;
      const queryOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.subject.toLowerCase().includes(q) ||
        a.courseCode.toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [assignments, filter, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim()) return;
    onAddAssignment({
      id: `asg-${Date.now()}`,
      title: title.trim(),
      courseCode: courseCode.trim().toUpperCase() || 'GEN-101',
      subject: subject.trim(),
      dueDate,
      dueLabel: `Due ${dueDate}`,
      status: 'pending',
      priority,
      estimatedHours: Number(estimatedHours) || 2,
    });
    setModalOpen(false);
    setTitle('');
    setCourseCode('');
    setSubject('');
  };

  const tabs: Array<{ id: 'all' | AssignmentStatus; label: string; count: number }> = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'pending', label: 'Pending', count: counts.pending },
    { id: 'overdue', label: 'Overdue', count: counts.overdue },
    { id: 'completed', label: 'Completed', count: counts.completed },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--cm-border)]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--cm-text)]">
            Assignments
          </h1>
          <p className="text-sm text-[var(--cm-muted)] mt-1">
            Manage pending, overdue, and completed coursework submissions.
          </p>
        </div>

        <InteractiveHover variant="cta" cursorLabel="ADD">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[var(--cm-primary)] text-white dark:text-[#08090D] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Assignment</span>
          </button>
        </InteractiveHover>
      </div>

      {/* Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--cm-surface)] border border-[var(--cm-border)] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-[var(--cm-primary)] text-white dark:text-[#08090D]'
                  : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[var(--cm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coursework..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Assignments List */}
      {filtered.length === 0 ? (
        <div className="cm-surface rounded-2xl p-12 text-center">
          <CheckSquare className="w-8 h-8 text-[var(--cm-muted)] mx-auto mb-3" />
          <p className="text-sm font-medium text-[var(--cm-text)]">No assignments in this view</p>
          <p className="text-xs text-[var(--cm-muted)] mt-1">
            Switch tabs or add a new assignment to keep track of upcoming deadlines.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-text)] cursor-pointer"
          >
            Show all assignments
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const isDone = item.status === 'completed';
            const isOverdue = item.status === 'overdue';
            return (
              <InteractiveHover
                key={item.id}
                variant="card"
                cursorLabel={isDone ? 'REOPEN' : 'OPEN'}
              >
                <div className="cm-surface rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleAssignment(item.id)}
                      aria-label={`Toggle completion for ${item.title}`}
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-[var(--cm-primary)] border-[var(--cm-primary)] text-white dark:text-[#08090D]'
                          : 'border-[var(--cm-border-strong)] hover:border-[var(--cm-primary)]'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </button>

                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          isDone ? 'line-through text-[var(--cm-muted)]' : 'text-[var(--cm-text)]'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--cm-muted)] mt-1">
                        {item.courseCode} · {item.subject} · Est. {item.estimatedHours}h · Priority: {item.priority}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pl-8 sm:pl-0 shrink-0">
                    <div className="text-left sm:text-right">
                      <p className="font-mono-tabular text-xs text-[var(--cm-text)]">{item.dueLabel}</p>
                      <p
                        className={`text-[11px] font-medium mt-0.5 ${
                          isDone
                            ? 'text-emerald-500'
                            : isOverdue
                              ? 'text-rose-500'
                              : 'text-[var(--cm-primary)]'
                        }`}
                      >
                        {isDone ? 'Completed' : isOverdue ? 'Overdue' : 'Pending'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteAssignment(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="p-2 rounded-lg text-[var(--cm-muted)] hover:text-rose-500 hover:bg-[var(--cm-surface-alt)] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </InteractiveHover>
            );
          })}
        </div>
      )}

      {/* New Assignment Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[var(--cm-border)] bg-[var(--cm-surface)] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--cm-text)]">Add Assignment</h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs text-[var(--cm-muted)] mb-1">Assignment Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Distributed Snapshot Protocol Lab"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--cm-muted)] mb-1">Course Code</label>
                  <input
                    type="text"
                    placeholder="e.g. CS-301"
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--cm-muted)] mb-1">Subject</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Distributed Systems"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[var(--cm-muted)] mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--cm-muted)] mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as AssignmentItem['priority'])}
                    className="w-full px-2.5 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[var(--cm-muted)] mb-1">Est. Hours</label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={estimatedHours}
                    onChange={(e) => setEstimatedHours(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium rounded-xl border border-[var(--cm-border)] text-[var(--cm-muted)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[var(--cm-primary)] text-white dark:text-[#08090D] cursor-pointer"
                >
                  Add Assignment
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
