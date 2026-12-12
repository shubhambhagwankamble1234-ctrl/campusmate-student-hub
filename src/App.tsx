import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import {
  INITIAL_ASSIGNMENTS,
  INITIAL_EVENTS,
  INITIAL_LOST_FOUND,
  INITIAL_NOTIFICATIONS,
  INITIAL_STUDY_GOALS,
  INITIAL_TIMETABLE,
  INITIAL_USER_PROFILE,
} from './data/sampleData';
import type {
  AppStage,
  AssignmentItem,
  CampusEvent,
  LostFoundItem,
  NotificationItem,
  StudyGoal,
  ThemeMode,
  TimetableSession,
  UserProfile,
  WorkspacePage,
} from './types/campus';
import { PasskeyGate } from './components/PasskeyGate';
import { CustomCursor } from './components/CustomCursor';
import { HeroLanding } from './components/HeroLanding';
import { DashboardShell } from './components/DashboardShell';
import { DashboardOverview } from './components/DashboardOverview';
import { TimetablePage } from './components/TimetablePage';
import { AssignmentsPage } from './components/AssignmentsPage';
import { EventsPage } from './components/EventsPage';
import { LostFoundPage } from './components/LostFoundPage';
import { StudyPlannerPage } from './components/StudyPlannerPage';
import { SettingsPage } from './components/SettingsPage';

const THEME_STORAGE_KEY = 'campusmate_theme';

export default function App() {
  const [stage, setStage] = useState<AppStage>('passkey');
  const [activePage, setActivePage] = useState<WorkspacePage>('dashboard');
  const [settingsTab, setSettingsTab] = useState<'profile' | 'preferences'>('preferences');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [profile, setProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [timetable, setTimetable] = useState<TimetableSession[]>(INITIAL_TIMETABLE);
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [events, setEvents] = useState<CampusEvent[]>(INITIAL_EVENTS);
  const [lostFound, setLostFound] = useState<LostFoundItem[]>(INITIAL_LOST_FOUND);
  const [studyGoals, setStudyGoals] = useState<StudyGoal[]>(INITIAL_STUDY_GOALS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleAssignment = (id: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === 'completed' ? 'pending' : 'completed' } : a
      )
    );
  };

  const handleAddAssignment = (item: AssignmentItem) => {
    setAssignments((prev) => [item, ...prev]);
  };

  const handleDeleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleEventRegistration = (id: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id !== id) return evt;
        const nextReg = !evt.registered;
        return {
          ...evt,
          registered: nextReg,
          spotsLeft: nextReg ? Math.max(0, evt.spotsLeft - 1) : evt.spotsLeft + 1,
        };
      })
    );
  };

  const handleAddLostFound = (item: LostFoundItem) => {
    setLostFound((prev) => [item, ...prev]);
  };

  const handleResolveLostFound = (id: string) => {
    setLostFound((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'resolved' } : item))
    );
  };

  const handleToggleStudyGoal = (id: string) => {
    setStudyGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  };

  const handleIncrementStudyGoal = (id: string) => {
    setStudyGoals((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const nextMins = Math.min(g.targetMinutes, g.completedMinutes + 15);
        return {
          ...g,
          completedMinutes: nextMins,
          completed: nextMins >= g.targetMinutes,
        };
      })
    );
  };

  const handleAddStudyGoal = (goal: StudyGoal) => {
    setStudyGoals((prev) => [goal, ...prev]);
  };

  const handleDeleteStudyGoal = (id: string) => {
    setStudyGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const handleAddTimetableSession = (session: TimetableSession) => {
    setTimetable((prev) => [...prev, session]);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleResetDemoData = () => {
    setProfile(INITIAL_USER_PROFILE);
    setTimetable(INITIAL_TIMETABLE);
    setAssignments(INITIAL_ASSIGNMENTS);
    setEvents(INITIAL_EVENTS);
    setLostFound(INITIAL_LOST_FOUND);
    setStudyGoals(INITIAL_STUDY_GOALS);
    setNotifications(INITIAL_NOTIFICATIONS);
  };

  const handleWorkspaceNavigate = (page: WorkspacePage, tab?: 'profile' | 'preferences') => {
    if (page === 'settings') {
      setSettingsTab(tab ?? 'preferences');
    }
    setActivePage(page);
  };

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <AnimatePresence mode="wait">
        {stage === 'passkey' && (
          <PasskeyGate
            key="stage-passkey"
            onUnlock={() => setStage('hero')}
          />
        )}

        {stage === 'hero' && (
          <HeroLanding
            key="stage-hero"
            theme={theme}
            onToggleTheme={toggleTheme}
            onEnterDashboard={() => {
              setActivePage('dashboard');
              setStage('workspace');
              window.scrollTo({ top: 0 });
            }}
            onLockSession={() => setStage('passkey')}
          />
        )}

        {stage === 'workspace' && (
          <DashboardShell
            key="stage-workspace"
            activePage={activePage}
            onNavigate={handleWorkspaceNavigate}
            theme={theme}
            onToggleTheme={toggleTheme}
            profile={profile}
            notifications={notifications}
            onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
            onMarkNotificationRead={handleMarkNotificationRead}
            timetable={timetable}
            assignments={assignments}
            events={events}
            lostFound={lostFound}
            onOpenIntro={() => {
              setStage('hero');
              window.scrollTo({ top: 0 });
            }}
            onLockApp={() => setStage('passkey')}
          >
            {activePage === 'dashboard' && (
              <DashboardOverview
                profile={profile}
                timetable={timetable}
                assignments={assignments}
                events={events}
                studyGoals={studyGoals}
                onNavigate={handleWorkspaceNavigate}
                onToggleAssignment={handleToggleAssignment}
                onToggleEventRegistration={handleToggleEventRegistration}
                onToggleStudyGoal={handleToggleStudyGoal}
                onIncrementStudyGoal={handleIncrementStudyGoal}
              />
            )}

            {activePage === 'timetable' && (
              <TimetablePage
                sessions={timetable}
                onAddSession={handleAddTimetableSession}
              />
            )}

            {activePage === 'assignments' && (
              <AssignmentsPage
                assignments={assignments}
                onToggleAssignment={handleToggleAssignment}
                onAddAssignment={handleAddAssignment}
                onDeleteAssignment={handleDeleteAssignment}
              />
            )}

            {activePage === 'events' && (
              <EventsPage
                events={events}
                onToggleRegistration={handleToggleEventRegistration}
              />
            )}

            {activePage === 'lost-found' && (
              <LostFoundPage
                items={lostFound}
                onAddItem={handleAddLostFound}
                onResolveItem={handleResolveLostFound}
              />
            )}

            {activePage === 'study-planner' && (
              <StudyPlannerPage
                goals={studyGoals}
                onToggleGoal={handleToggleStudyGoal}
                onIncrementGoal={handleIncrementStudyGoal}
                onAddGoal={handleAddStudyGoal}
                onDeleteGoal={handleDeleteStudyGoal}
              />
            )}

            {activePage === 'settings' && (
              <SettingsPage
                initialTab={settingsTab}
                theme={theme}
                onSetTheme={setTheme}
                profile={profile}
                onUpdateProfile={setProfile}
                onOpenIntro={() => {
                  setStage('hero');
                  window.scrollTo({ top: 0 });
                }}
                onLockApp={() => setStage('passkey')}
                onResetDemoData={handleResetDemoData}
              />
            )}
          </DashboardShell>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
