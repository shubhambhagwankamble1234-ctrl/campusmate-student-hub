import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Compass, MapPin, Search, Users, X } from 'lucide-react';
import type { CampusEvent } from '../types/campus';
import { InteractiveHover } from './InteractiveHover';

interface EventsPageProps {
  events: CampusEvent[];
  onToggleRegistration: (id: string) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ events, onToggleRegistration }) => {
  const [category, setCategory] = useState<'All' | CampusEvent['category'] | 'Registered'>('All');
  const [query, setQuery] = useState('');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === selectedEventId) ?? null,
    [events, selectedEventId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((evt) => {
      const catOk =
        category === 'All' ||
        (category === 'Registered' ? evt.registered : evt.category === category);
      const queryOk =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.organizer.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [events, category, query]);

  const categories: Array<'All' | CampusEvent['category'] | 'Registered'> = [
    'All',
    'Hackathon',
    'Workshop',
    'Symposium',
    'Cultural',
    'Registered',
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--cm-border)]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--cm-text)]">
            Campus Events
          </h1>
          <p className="text-sm text-[var(--cm-muted)] mt-1">
            Hackathons, design workshops, technical symposia, and cultural gatherings.
          </p>
        </div>
        <div className="text-xs font-mono-tabular text-[var(--cm-primary)]">
          {events.filter((e) => e.registered).length} Registered This Term
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--cm-surface)] border border-[var(--cm-border)] overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-[var(--cm-primary)] text-white dark:text-[#08090D]'
                  : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[var(--cm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events or venues..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Event Cards */}
      {filtered.length === 0 ? (
        <div className="cm-surface rounded-2xl p-12 text-center">
          <Compass className="w-8 h-8 text-[var(--cm-muted)] mx-auto mb-3" />
          <p className="text-sm font-medium text-[var(--cm-text)]">No events match your filter</p>
          <p className="text-xs text-[var(--cm-muted)] mt-1">
            Clear your search or switch event categories to view upcoming activities.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-primary)] text-[var(--cm-text)] cursor-pointer"
          >
            View all events
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((evt) => (
            <InteractiveHover key={evt.id} variant="card" cursorLabel="EXPLORE">
              <article className="cm-surface rounded-2xl overflow-hidden flex flex-col justify-between h-full">
                <div>
                  {evt.image ? (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--cm-surface-alt)] border-b border-[var(--cm-border)]">
                      <img
                        src={evt.image}
                        alt={evt.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full bg-[var(--cm-surface-alt)] border-b border-[var(--cm-border)] flex flex-col justify-between p-6">
                      <span className="font-mono-tabular text-xs text-[var(--cm-primary)]">
                        {evt.category}
                      </span>
                      <p className="font-display text-3xl font-bold tracking-tight text-[var(--cm-text)]">
                        {evt.organizer}
                      </p>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--cm-muted)] mb-2">
                      <span className="font-mono-tabular text-[var(--cm-primary)]">
                        {evt.category} · {evt.dateLabel}
                      </span>
                      <span className="font-mono-tabular">{evt.spotsLeft} spots left</span>
                    </div>

                    <h2 className="text-lg font-semibold text-[var(--cm-text)] leading-snug">
                      {evt.title}
                    </h2>

                    <p className="text-xs text-[var(--cm-muted)] mt-2.5 leading-relaxed line-clamp-2">
                      {evt.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--cm-border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[var(--cm-muted)]">
                    <MapPin className="w-3.5 h-3.5 text-[var(--cm-primary)] shrink-0" />
                    <span>{evt.venue}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedEventId(evt.id)}
                      data-cursor="hover"
                      data-cursor-label="VIEW"
                      className="px-3.5 py-2 text-xs font-medium rounded-xl border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleRegistration(evt.id)}
                      data-cursor="hover"
                      data-cursor-label={evt.registered ? 'SAVED' : 'RSVP'}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        evt.registered
                          ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                          : 'bg-[var(--cm-primary)] text-white dark:text-[#08090D] hover:opacity-90'
                      }`}
                    >
                      {evt.registered ? 'Registered' : 'Register'}
                    </button>
                  </div>
                </div>
              </article>
            </InteractiveHover>
          ))}
        </div>
      )}

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEventId(null)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-[var(--cm-border)] bg-[var(--cm-surface)] overflow-hidden shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              {selectedEvent.image && (
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-48 object-cover border-b border-[var(--cm-border)]"
                />
              )}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-tabular text-xs text-[var(--cm-primary)]">
                      {selectedEvent.category} · {selectedEvent.organizer}
                    </p>
                    <h3 className="text-xl font-semibold text-[var(--cm-text)] mt-1">
                      {selectedEvent.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedEventId(null)}
                    aria-label="Close event details"
                    className="p-1.5 rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[var(--cm-muted)] leading-relaxed">
                  {selectedEvent.description}
                </p>

                <div className="space-y-2.5 py-4 border-y border-[var(--cm-border)] text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--cm-muted)] inline-flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" /> Date &amp; Time
                    </span>
                    <span className="font-mono-tabular text-[var(--cm-text)]">
                      {selectedEvent.dateLabel} · {selectedEvent.timeLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--cm-muted)] inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" /> Venue
                    </span>
                    <span className="text-[var(--cm-text)]">{selectedEvent.venue}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--cm-muted)] inline-flex items-center gap-2">
                      <Users className="w-3.5 h-3.5" /> Availability
                    </span>
                    <span className="font-mono-tabular text-[var(--cm-text)]">
                      {selectedEvent.spotsLeft} seats remaining
                    </span>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedEventId(null)}
                    className="px-4 py-2 text-xs font-medium rounded-xl border border-[var(--cm-border)] text-[var(--cm-muted)] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleRegistration(selectedEvent.id)}
                    className={`px-5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                      selectedEvent.registered
                        ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                        : 'bg-[var(--cm-primary)] text-white dark:text-[#08090D]'
                    }`}
                  >
                    {selectedEvent.registered ? 'Cancel Registration' : 'Confirm Registration'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
