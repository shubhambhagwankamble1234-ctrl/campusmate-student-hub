import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  BookOpen,
  Calendar,
  Compass,
  LayoutDashboard,
  Lock,
  Menu,
  Moon,
  PackageSearch,
  Search,
  Settings,
  Sparkles,
  Sun,
  Target,
  X,
} from 'lucide-react';
import type {
  AssignmentItem,
  CampusEvent,
  LostFoundItem,
  NotificationItem,
  ThemeMode,
  TimetableSession,
  UserProfile,
  WorkspacePage,
} from '../types/campus';
import { BrandMark } from './BrandMark';

interface DashboardShellProps {
  activePage: WorkspacePage;
  onNavigate: (page: WorkspacePage, settingsTab?: 'profile' | 'preferences') => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  profile: UserProfile;
  notifications: NotificationItem[];
  onMarkAllNotificationsRead: () => void;
  onMarkNotificationRead: (id: string) => void;
  timetable: TimetableSession[];
  assignments: AssignmentItem[];
  events: CampusEvent[];
  lostFound: LostFoundItem[];
  onOpenIntro: () => void;
  onLockApp: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: WorkspacePage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'timetable', label: 'Timetable', icon: Calendar },
  { id: 'assignments', label: 'Assignments', icon: BookOpen },
  { id: 'events', label: 'Campus Events', icon: Compass },
  { id: 'lost-found', label: 'Lost & Found', icon: PackageSearch },
  { id: 'study-planner', label: 'Study Planner', icon: Target },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const DashboardShell: React.FC<DashboardShellProps> = ({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  profile,
  notifications,
  onMarkAllNotificationsRead,
  onMarkNotificationRead,
  timetable,
  assignments,
  events,
  lostFound,
  onOpenIntro,
  onLockApp,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (!notifOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [notifOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ id: string; title: string; subtitle: string; page: WorkspacePage }> = [];

    timetable.forEach((t) => {
      if (
        t.title.toLowerCase().includes(q) ||
        t.courseCode.toLowerCase().includes(q) ||
        t.room.toLowerCase().includes(q)
      ) {
        results.push({
          id: t.id,
          title: `${t.courseCode} · ${t.title}`,
          subtitle: `Timetable · ${t.day} ${t.startTime} · ${t.room}`,
          page: 'timetable',
        });
      }
    });

    assignments.forEach((a) => {
      if (a.title.toLowerCase().includes(q) || a.subject.toLowerCase().includes(q)) {
        results.push({
          id: a.id,
          title: a.title,
          subtitle: `Assignment · ${a.subject} · ${a.dueLabel}`,
          page: 'assignments',
        });
      }
    });

    events.forEach((e) => {
      if (e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q)) {
        results.push({
          id: e.id,
          title: e.title,
          subtitle: `Event · ${e.dateLabel} · ${e.venue}`,
          page: 'events',
        });
      }
    });

    lostFound.forEach((lf) => {
      if (lf.title.toLowerCase().includes(q) || lf.location.toLowerCase().includes(q)) {
        results.push({
          id: lf.id,
          title: lf.title,
          subtitle: `Lost & Found · ${lf.location}`,
          page: 'lost-found',
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery, timetable, assignments, events, lostFound]);

  const handleNavClick = (page: WorkspacePage, tab?: 'profile' | 'preferences') => {
    onNavigate(page, tab);
    setMobileMenuOpen(false);
  };

  const renderSidebar = () => (
    <div className="flex flex-col h-full justify-between py-5 px-3.5">
      <div>
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-2.5 px-2.5 h-9 mb-6 text-left cursor-pointer"
        >
          <BrandMark className="w-6 h-6 text-[var(--cm-text)] shrink-0" />
          <span className="text-base font-semibold tracking-tight text-[var(--cm-text)]">
            CampusMate
          </span>
        </button>

        {/* Primary Navigation */}
        <div className="px-2.5 mb-2">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--cm-muted)]">
            Workspace
          </p>
        </div>

        <nav aria-label="Workspace navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id, item.id === 'settings' ? 'preferences' : undefined)}
                className={`w-full flex items-center gap-3 px-2.5 h-9 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--cm-surface-alt)] text-[var(--cm-text)] border border-[var(--cm-border)]'
                    : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)]/55 border border-transparent'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[var(--cm-primary)]' : 'text-[var(--cm-muted)]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Workspace Controls */}
      <div className="pt-4 border-t border-[var(--cm-border)] space-y-1">
        <button
          type="button"
          onClick={onOpenIntro}
          className="w-full flex items-center gap-3 px-2.5 h-8 text-xs font-medium text-[var(--cm-muted)] hover:text-[var(--cm-text)] rounded-lg hover:bg-[var(--cm-surface-alt)]/55 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>View Intro</span>
        </button>
        <button
          type="button"
          onClick={onLockApp}
          className="w-full flex items-center gap-3 px-2.5 h-8 text-xs font-medium text-[var(--cm-muted)] hover:text-[var(--cm-text)] rounded-lg hover:bg-[var(--cm-surface-alt)]/55 transition-colors cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>Lock Session</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--cm-bg)] text-[var(--cm-text)] flex transition-colors duration-200">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 border-r border-[var(--cm-border)] bg-[var(--cm-surface)] sticky top-0 h-screen z-20">
        {renderSidebar()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-64 max-w-[82vw] h-full bg-[var(--cm-surface)] border-r border-[var(--cm-border)]"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="absolute top-4 right-3 w-8 h-8 flex items-center justify-center rounded-lg text-[var(--cm-muted)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-surface-alt)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              {renderSidebar()}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-[var(--cm-border)] bg-[var(--cm-bg)]/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
            {/* Left: Mobile Menu + Search */}
            <div className="flex items-center gap-2.5 flex-1 max-w-md relative min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] shrink-0 cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-[var(--cm-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  placeholder="Search classes, tasks, events..."
                  aria-label="Search campus workspace"
                  className="w-full h-9 pl-9 pr-3.5 text-sm rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] placeholder:text-[var(--cm-muted)] focus:border-[var(--cm-primary)] focus:outline-none transition-colors"
                />

                {/* Search Results Dropdown */}
                {searchFocused && searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] shadow-xl overflow-hidden z-40">
                    {searchResults.length === 0 ? (
                      <div className="px-4 py-3 text-xs text-[var(--cm-muted)]">
                        No matches for &ldquo;{searchQuery}&rdquo;
                      </div>
                    ) : (
                      <div className="divide-y divide-[var(--cm-border)]">
                        {searchResults.map((res) => (
                          <button
                            key={res.id}
                            type="button"
                            onMouseDown={() => {
                              onNavigate(res.page);
                              setSearchQuery('');
                            }}
                            className="w-full px-4 py-2.5 text-left hover:bg-[var(--cm-surface-alt)] transition-colors cursor-pointer"
                          >
                            <p className="text-xs font-medium text-[var(--cm-text)] truncate">{res.title}</p>
                            <p className="text-[11px] text-[var(--cm-muted)] truncate mt-0.5">{res.subtitle}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Notifications, Theme Toggle, Profile */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label={`Notifications (${unreadCount} unread)`}
                  className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--cm-primary)] text-white dark:text-[#090A0F] text-[10px] font-mono-tabular font-semibold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] shadow-xl overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-[var(--cm-border)] flex items-center justify-between">
                        <span className="text-xs font-semibold text-[var(--cm-text)]">Notifications</span>
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={onMarkAllNotificationsRead}
                            className="text-[11px] font-medium text-[var(--cm-primary)] hover:underline cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="divide-y divide-[var(--cm-border)] max-h-80 overflow-y-auto">
                        {notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              onMarkNotificationRead(n.id);
                              onNavigate(n.targetPage);
                              setNotifOpen(false);
                            }}
                            className={`w-full px-4 py-3 text-left hover:bg-[var(--cm-surface-alt)] transition-colors cursor-pointer ${
                              n.read ? 'opacity-65' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-[var(--cm-text)]">{n.title}</span>
                              <span className="text-[10px] font-mono-tabular text-[var(--cm-muted)] shrink-0">
                                {n.timeAgo}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--cm-muted)] mt-1 leading-relaxed">{n.detail}</p>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Profile Button */}
              <button
                type="button"
                onClick={() => onNavigate('settings', 'profile')}
                className="h-9 flex items-center gap-2.5 pl-1.5 pr-2.5 sm:pr-3 rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] hover:border-[var(--cm-border-strong)] transition-colors cursor-pointer"
              >
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-md object-cover bg-[var(--cm-surface-alt)]"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-medium text-[var(--cm-text)] leading-none">{profile.name}</p>
                  <p className="text-[10px] text-[var(--cm-muted)] mt-0.5 leading-none">{profile.semester}</p>
                </div>
              </button>
            </div>
          </div>
        </header>

        {/* Page Viewport */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};
