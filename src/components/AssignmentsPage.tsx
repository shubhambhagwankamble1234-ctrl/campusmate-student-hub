import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckSquare, Plus, Search, Trash2, X } from 'lucide-react';
import type { AssignmentItem, AssignmentStatus } from '../types/campus';
import { PageHeader } from './PageHeader';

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
      <PageHeader
        title="Assignments"
        description="Track pending, overdue, and completed coursework submissions."
        actions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Assignment</span>
          </button>
        }
      />

      {/* Minimal Underline Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--cm-border)]">
        <div className="flex items-center gap-5 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`pb-2.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px ${
                filter === tab.id
                  ? 'border-[var(--cm-primary)] text-[var(--cm-primary)] font-medium'
                  : 'border-transparent text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 pb-2">
          <Search className="w-3.5 h-3.5 text-[var(--cm-muted)] absolute left-3 top-[10px] pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coursework..."
            className="w-full h-8 pl-8 pr-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Clean Divided Assignments List */}
      {filtered.length === 0 ? (
        <div className="cm-surface rounded-xl p-12 text-center">
          <CheckSquare className="w-7 h-7 text-[var(--cm-muted)] mx-auto mb-3" />
          <p className="text-sm font-medium text-[var(--cm-text)]">No assignments in this view</p>
          <p className="text-xs text-[var(--cm-muted)] mt-1">
            Switch tabs or add a new assignment to track upcoming deadlines.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-4 h-8 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-text)] cursor-pointer"
          >
            Show all assignments
          </button>
        </div>
      ) : (
        <div className="cm-surface rounded-xl divide-y divide-[var(--cm-border)] overflow-hidden">
          {filtered.map((item) => {
            const isDone = item.status === 'completed';
            const isOverdue = item.status === 'overdue';
            return (
              <div
                key={item.id}
                className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--cm-surface-alt)]/35 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleAssignment(item.id)}
                    aria-label={`Toggle completion for ${item.title}`}
                    className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-[var(--cm-primary)] border-[var(--cm-primary)] text-white dark:text-[#111111]'
                        : 'border-[var(--cm-border-strong)] hover:border-[var(--cm-primary)]'
                    }`}
                  >
                    {isDone && <Check className="w-3 h-3" strokeWidth={2.5} />}
                  </button>

                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        isDone ? 'line-through text-[var(--cm-muted)]' : 'text-[var(--cm-text)]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                      {item.courseCode} · {item.subject} · {item.estimatedHours}h
                      {item.priority === 'High' && !isDone ? ' · High priority' : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0 shrink-0">
                  <div className="text-left sm:text-right">
                    <p className="font-mono-tabular text-xs text-[var(--cm-text)]">{item.dueLabel}</p>
                    <p
                      className={`text-[11px] font-medium mt-0.5 ${
                        isDone
                          ? 'text-emerald-500'
                          : isOverdue
                            ? 'text-rose-500'
                            : 'text-[var(--cm-muted)]'
                      }`}
                    >
                      {isDone ? 'Completed' : isOverdue ? 'Overdue' : 'Pending'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteAssignment(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-[var(--cm-muted)] opacity-60 hover:opacity-100 hover:text-rose-500 hover:bg-[var(--cm-surface-alt)] transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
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
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--cm-text)]">Add Assignment</h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Assignment Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Distributed Snapshot Protocol Lab"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Course Code</label>
                  <input
                    type="text"
                    placeholder="e.g. CS-301"
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Subject</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Distributed Systems"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full h-9 px-2.5 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as AssignmentItem['priority'])}
                    className="w-full h-9 px-2.5 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Est. Hours</label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={estimatedHours}
                    onChange={(e) => setEstimatedHours(e.target.value)}
                    className="w-full h-9 px-2.5 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular focus:border-[var(--cm-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-9 px-4 text-xs font-medium rounded-lg border border-[var(--cm-border)] text-[var(--cm-muted)] hover:text-[var(--cm-text)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors cursor-pointer"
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
