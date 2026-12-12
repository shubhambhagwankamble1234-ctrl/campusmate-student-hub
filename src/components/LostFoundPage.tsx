import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mail, MapPin, PackageSearch, Plus, Search, X } from 'lucide-react';
import type { LostFoundItem } from '../types/campus';
import { PageHeader } from './PageHeader';

interface LostFoundPageProps {
  items: LostFoundItem[];
  onAddItem: (item: LostFoundItem) => void;
  onResolveItem: (id: string) => void;
}

export const LostFoundPage: React.FC<LostFoundPageProps> = ({
  items,
  onAddItem,
  onResolveItem,
}) => {
  const [filter, setFilter] = useState<'all' | LostFoundItem['status']>('all');
  const [query, setQuery] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<LostFoundItem | null>(null);

  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<'lost' | 'found'>('lost');
  const [category, setCategory] = useState('Electronics');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const statusOk = filter === 'all' || item.status === filter;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [items, filter, query]);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;
    onAddItem({
      id: `lf-${Date.now()}`,
      title: title.trim(),
      status,
      category,
      location: location.trim(),
      dateReported: 'Dec 08, 2026',
      reporter: 'Shubham Kamble',
      contact: 'shubham.kamble@campusmate.edu',
      description: description.trim() || 'Logged via CampusMate Lost & Found desk.',
    });
    setReportOpen(false);
    setTitle('');
    setLocation('');
    setDescription('');
  };

  const tabs: Array<{ id: 'all' | LostFoundItem['status']; label: string }> = [
    { id: 'all', label: 'All Items' },
    { id: 'lost', label: 'Lost' },
    { id: 'found', label: 'Found' },
    { id: 'resolved', label: 'Resolved' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Lost & Found"
        description="Search campus recovery logs or report misplaced items across academic buildings."
        actions={
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Report Item</span>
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
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 pb-2">
          <Search className="w-3.5 h-3.5 text-[var(--cm-muted)] absolute left-3 top-[10px] pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items or locations..."
            className="w-full h-8 pl-8 pr-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Items Grid */}
      {filtered.length === 0 ? (
        <div className="cm-surface rounded-xl p-12 text-center">
          <PackageSearch className="w-7 h-7 text-[var(--cm-muted)] mx-auto mb-3" />
          <p className="text-sm font-medium text-[var(--cm-text)]">No items match your search</p>
          <p className="text-xs text-[var(--cm-muted)] mt-1">
            Try clearing your filter or report a new lost or found item.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-4 h-8 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-text)] cursor-pointer"
          >
            Reset search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="cm-surface cm-surface-interactive rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                  <span className="font-mono-tabular text-[var(--cm-muted)]">
                    {item.category} · {item.dateReported}
                  </span>
                  <span
                    className={`font-medium capitalize ${
                      item.status === 'resolved'
                        ? 'text-emerald-500'
                        : item.status === 'lost'
                          ? 'text-[var(--cm-primary)]'
                          : 'text-[var(--cm-text)]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h2 className="text-base font-semibold text-[var(--cm-text)] leading-snug">
                  {item.title}
                </h2>

                <p className="text-xs text-[var(--cm-muted)] mt-2 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--cm-border)] flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--cm-muted)] truncate">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="text-xs font-medium text-[var(--cm-primary)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] p-6 shadow-2xl space-y-4"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tabular text-xs text-[var(--cm-primary)] uppercase">
                    {activeItem.status} · {activeItem.category}
                  </p>
                  <h3 className="text-lg font-semibold text-[var(--cm-text)] mt-1">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close item details"
                  className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[var(--cm-muted)] leading-relaxed">
                {activeItem.description}
              </p>

              <div className="space-y-2.5 py-4 border-y border-[var(--cm-border)] text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)]">Location</span>
                  <span className="text-[var(--cm-text)]">{activeItem.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)]">Reported By</span>
                  <span className="text-[var(--cm-text)]">{activeItem.reporter}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cm-muted)] inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Contact
                  </span>
                  <span className="font-mono-tabular text-[var(--cm-primary)]">{activeItem.contact}</span>
                </div>
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="h-9 px-4 text-xs font-medium rounded-lg border border-[var(--cm-border)] text-[var(--cm-muted)] hover:text-[var(--cm-text)] cursor-pointer"
                >
                  Close
                </button>
                {activeItem.status !== 'resolved' && (
                  <button
                    type="button"
                    onClick={() => {
                      onResolveItem(activeItem.id);
                      setActiveItem({ ...activeItem, status: 'resolved' });
                    }}
                    className="inline-flex items-center gap-1.5 h-9 px-4 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Resolved</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Report Item Modal */}
      <AnimatePresence>
        {reportOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReportOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleReportSubmit}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--cm-text)]">Report Lost or Found Item</h3>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Report Type</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'lost' | 'found')}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  >
                    <option value="lost">Lost Item</option>
                    <option value="found">Found Item</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Documents">Documents</option>
                    <option value="Personal">Personal</option>
                    <option value="Stationery">Stationery</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Item Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Silver Apple Pencil 2nd Gen"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Campus Location</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Central Library 2nd Floor"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Distinguishing details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] resize-none focus:border-[var(--cm-primary)] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="h-9 px-4 text-xs font-medium rounded-lg border border-[var(--cm-border)] text-[var(--cm-muted)] hover:text-[var(--cm-text)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors cursor-pointer"
                >
                  Publish Report
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
