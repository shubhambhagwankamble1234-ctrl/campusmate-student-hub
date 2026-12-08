import React, { useState } from 'react';
import { Check, Lock, Moon, RotateCcw, Sparkles, Sun } from 'lucide-react';
import type { ThemeMode, UserProfile } from '../types/campus';

interface SettingsPageProps {
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onOpenIntro: () => void;
  onLockApp: () => void;
  onResetDemoData: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  theme,
  onSetTheme,
  profile,
  onUpdateProfile,
  onOpenIntro,
  onLockApp,
  onResetDemoData,
}) => {
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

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
      <div className="pb-6 border-b border-[var(--cm-border)]">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--cm-text)]">
          Settings
        </h1>
        <p className="text-sm text-[var(--cm-muted)] mt-1">
          Appearance preferences, student profile details, and workspace controls.
        </p>
      </div>

      {/* Theme Appearance */}
      <section className="cm-surface rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--cm-text)]">Appearance</h2>
          <p className="text-xs text-[var(--cm-muted)] mt-0.5">
            Theme selection is saved locally in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onSetTheme('dark')}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
              theme === 'dark'
                ? 'border-[var(--cm-primary)] bg-[var(--cm-surface-alt)] shadow-[0_0_24px_var(--cm-glow)]'
                : 'border-[var(--cm-border)] hover:border-[var(--cm-border-strong)]'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--cm-text)]">
                <Moon className="w-4 h-4 text-[var(--cm-primary)]" />
                Dark Theme
              </span>
              {theme === 'dark' && <Check className="w-4 h-4 text-[var(--cm-primary)]" />}
            </div>
            <p className="text-xs text-[var(--cm-muted)]">
              Obsidian #08090D canvas with soft violet accent illumination.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSetTheme('light')}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
              theme === 'light'
                ? 'border-[var(--cm-primary)] bg-[var(--cm-surface-alt)] shadow-[0_0_24px_var(--cm-glow)]'
                : 'border-[var(--cm-border)] hover:border-[var(--cm-border-strong)]'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--cm-text)]">
                <Sun className="w-4 h-4 text-[var(--cm-primary)]" />
                Light Theme
              </span>
              {theme === 'light' && <Check className="w-4 h-4 text-[var(--cm-primary)]" />}
            </div>
            <p className="text-xs text-[var(--cm-muted)]">
              Crisp #F7F7FB daylight canvas with high-contrast editorial ink.
            </p>
          </button>
        </div>
      </section>

      {/* Student Profile Preferences */}
      <form onSubmit={handleSave} className="cm-surface rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-xl object-cover border border-[var(--cm-border)]"
          />
          <div>
            <h2 className="text-base font-semibold text-[var(--cm-text)]">Student Profile</h2>
            <p className="text-xs text-[var(--cm-muted)] mt-0.5">
              Changes update your dashboard greeting and identity across modules.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-[var(--cm-muted)] mb-1.5">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--cm-muted)] mb-1.5">Student ID</label>
            <input
              type="text"
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)] font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--cm-muted)] mb-1.5">Academic Major</label>
            <input
              type="text"
              value={form.major}
              onChange={(e) => setForm({ ...form, major: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--cm-muted)] mb-1.5">Semester</label>
            <input
              type="text"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[var(--cm-border)] bg-[var(--cm-bg)] text-[var(--cm-text)]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[var(--cm-border)]">
          <div className="text-xs text-emerald-500">
            {savedNotice ? 'Preferences saved locally.' : ''}
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-[var(--cm-primary)] text-white dark:text-[#08090D] hover:opacity-90 cursor-pointer"
          >
            Save Profile
          </button>
        </div>
      </form>

      {/* Experience & Session Controls */}
      <section className="cm-surface rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--cm-text)]">Showcase &amp; Session Controls</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenIntro}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
            <span>View Hero Intro</span>
          </button>
          <button
            type="button"
            onClick={onLockApp}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-[var(--cm-border)] hover:border-[var(--cm-border-strong)] text-[var(--cm-text)] cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[var(--cm-primary)]" />
            <span>Replay Passkey Screen</span>
          </button>
          <button
            type="button"
            onClick={onResetDemoData}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-[var(--cm-border)] hover:border-rose-500/50 text-[var(--cm-muted)] hover:text-rose-500 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sample Data</span>
          </button>
        </div>
      </section>
    </div>
  );
};
