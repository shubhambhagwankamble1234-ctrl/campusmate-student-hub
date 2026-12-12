import React, { useEffect, useState } from 'react';
import { Check, Lock, Moon, RotateCcw, Sparkles, Sun } from 'lucide-react';
import type { ThemeMode, UserProfile } from '../types/campus';
import { PageHeader } from './PageHeader';

interface SettingsPageProps {
  initialTab?: 'profile' | 'preferences';
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onOpenIntro: () => void;
  onLockApp: () => void;
  onResetDemoData: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  initialTab = 'preferences',
  theme,
  onSetTheme,
  profile,
  onUpdateProfile,
  onOpenIntro,
  onLockApp,
  onResetDemoData,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences'>(initialTab);
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = form.name.trim().split(/\s+/);
    const updated: UserProfile = {
      ...form,
      firstName: parts[0] || 'Shubham',
    };
    onUpdateProfile(updated);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader
        title={activeTab === 'profile' ? 'Student Profile' : 'Settings'}
        description={
          activeTab === 'profile'
            ? 'Manage your student identity, academic details, and greeting across CampusMate.'
            : 'Appearance preferences and workspace session controls.'
        }
        actions={
          <div className="flex items-center gap-1 p-1 h-9 rounded-lg bg-[var(--cm-surface)] border border-[var(--cm-border)]">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-3 h-7 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-[var(--cm-primary)] text-white dark:text-[#090A0F]'
                  : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
              }`}
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('preferences')}
              className={`px-3 h-7 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'preferences'
                  ? 'bg-[var(--cm-primary)] text-white dark:text-[#090A0F]'
                  : 'text-[var(--cm-muted)] hover:text-[var(--cm-text)]'
              }`}
            >
              Preferences
            </button>
          </div>
        }
      />

      {activeTab === 'profile' ? (
        <form onSubmit={handleSave} className="cm-surface rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-4 pb-5 border-b border-[var(--cm-border)]">
            <img
              src={profile.avatar}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-cover border border-[var(--cm-border)] bg-[var(--cm-surface-alt)]"
            />
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-[var(--cm-text)] truncate">{profile.name}</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5 truncate">
                {profile.studentId} · {profile.major}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1.5">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1.5">Student ID</label>
              <input
                type="text"
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular focus:border-[var(--cm-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1.5">Academic Major</label>
              <input
                type="text"
                value={form.major}
                onChange={(e) => setForm({ ...form, major: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1.5">Semester</label>
              <input
                type="text"
                value={form.semester}
                onChange={(e) => setForm({ ...form, semester: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--cm-muted)] mb-1.5">University Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-lg border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] focus:border-[var(--cm-primary)] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[var(--cm-border)]">
            <div className="text-xs text-emerald-500">
              {savedNotice ? 'Profile updated.' : ''}
            </div>
            <button
              type="submit"
              className="h-9 px-4 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#090A0F] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-5">
          {/* Theme Appearance */}
          <section className="cm-surface rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--cm-text)]">Appearance</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                Theme preference is saved locally in your browser.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => onSetTheme('dark')}
                className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'border-[var(--cm-primary)] bg-[var(--cm-surface-alt)]/70'
                    : 'border-[var(--cm-border)] hover:border-[var(--cm-border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--cm-text)]">
                    <Moon className="w-4 h-4 text-[var(--cm-primary)]" />
                    Dark Theme
                  </span>
                  {theme === 'dark' && <Check className="w-4 h-4 text-[var(--cm-primary)]" />}
                </div>
                <p className="text-xs text-[var(--cm-muted)]">
                  Low-glare dark workspace with crisp contrast and violet accents.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSetTheme('light')}
                className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'border-[var(--cm-primary)] bg-[var(--cm-surface-alt)]/70'
                    : 'border-[var(--cm-border)] hover:border-[var(--cm-border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--cm-text)]">
                    <Sun className="w-4 h-4 text-[var(--cm-primary)]" />
                    Light Theme
                  </span>
                  {theme === 'light' && <Check className="w-4 h-4 text-[var(--cm-primary)]" />}
                </div>
                <p className="text-xs text-[var(--cm-muted)]">
                  Bright daylight canvas with clean borders and clear hierarchy.
                </p>
              </button>
            </div>
          </section>

          {/* Session Controls */}
          <section className="cm-surface rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--cm-text)]">Session &amp; Workspace Controls</h2>
              <p className="text-xs text-[var(--cm-muted)] mt-0.5">
                Quickly revisit the intro experience, lock your workspace, or restore default sample records.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenIntro}
                className="inline-flex items-center gap-2 h-9 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
                <span>View Hero Intro</span>
              </button>
              <button
                type="button"
                onClick={onLockApp}
                className="inline-flex items-center gap-2 h-9 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
                <span>Replay Passkey Screen</span>
              </button>
              <button
                type="button"
                onClick={onResetDemoData}
                className="inline-flex items-center gap-2 h-9 px-3.5 text-xs font-medium rounded-lg border border-[var(--cm-border)] hover:border-rose-500/45 text-[var(--cm-muted)] hover:text-rose-500 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Sample Data</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
