import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Lock, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/campus';
import { BrandMark } from './BrandMark';
import { CampusOrbital3D } from './CampusOrbital3D';

interface HeroLandingProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onEnterDashboard: () => void;
  onLockSession: () => void;
}

const CAPABILITIES = [
  {
    title: 'Weekly Timetable',
    description:
      'Navigate lectures, studios, and lab sessions with clear classroom locations and attendance tracking.',
    meta: '92.4% avg attendance',
  },
  {
    title: 'Assignments & Deadlines',
    description:
      'Track pending, overdue, and completed coursework with time estimates and instant completion toggles.',
    meta: '3 pending · 1 overdue',
  },
  {
    title: 'Study Planner & Timer',
    description:
      'Structure daily study blocks with progress tracking and an integrated 25-minute Pomodoro timer.',
    meta: '14.5h logged this week',
  },
  {
    title: 'Events & Lost & Found',
    description:
      'Discover hackathons, workshops, and symposia alongside a searchable campus recovery desk.',
    meta: '4 upcoming events',
  },
];

export const HeroLanding: React.FC<HeroLandingProps> = ({
  theme,
  onToggleTheme,
  onEnterDashboard,
  onLockSession,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--cm-bg)] text-[var(--cm-text)] relative overflow-x-hidden transition-colors duration-200">
      {/* Top Bar */}
      <header className="relative z-20 max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-6 border-b border-[var(--cm-border)]">
        <a
          href="#hero-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--cm-text)] whitespace-nowrap shrink-0"
        >
          <BrandMark className="w-5 h-5" />
          <span>CampusMate</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[var(--cm-muted)]">
          <button
            type="button"
            onClick={() => scrollToSection('hero-top')}
            className="hover:text-[var(--cm-text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('capabilities')}
            className="hover:text-[var(--cm-text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Capabilities
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('campus-pulse')}
            className="hover:text-[var(--cm-text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Campus Life
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onEnterDashboard}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Enter Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="hero-top" className="relative z-10">
        <section className="max-w-6xl mx-auto px-6 md:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-medium tracking-wide text-[var(--cm-primary)] mb-4"
              >
                Smart Student Hub
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-[var(--cm-text)] mb-5 text-balance"
              >
                Your campus.
                <span className="block text-[var(--cm-primary)]">Your world.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-base text-[var(--cm-muted)] max-w-lg leading-relaxed mb-8"
              >
                One calm, structured workspace to manage your timetable, track deadlines, plan study sessions, and stay connected across campus.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={onEnterDashboard}
                  className="inline-flex items-center gap-2 h-10 px-5 text-sm font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('capabilities')}
                  className="inline-flex items-center gap-2 h-10 px-5 text-sm font-medium rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Features</span>
                </button>
              </motion.div>

              <div className="mt-10 pt-5 border-t border-[var(--cm-border)] w-full max-w-lg flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--cm-muted)]">
                <span>Timetable · Assignments · Events · Study Focus</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--cm-text)] transition-colors cursor-pointer"
                  >
                    {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                    <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLockSession}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--cm-text)] transition-colors cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Passkey</span>
                  </button>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <CampusOrbital3D />
            </motion.div>
          </div>
        </section>

        {/* Capabilities — Clean Hairline 2x2 Grid */}
        <section
          id="capabilities"
          className="max-w-6xl mx-auto px-6 md:px-8 py-14 sm:py-18 border-t border-[var(--cm-border)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--cm-text)]">
                Built around the rhythm of a semester
              </h2>
              <p className="text-sm text-[var(--cm-muted)] mt-1">
                Every module removes friction between lectures, deadlines, and campus life.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--cm-border)] bg-[var(--cm-border)] grid grid-cols-1 md:grid-cols-2 gap-px overflow-hidden">
            {CAPABILITIES.map((cap) => (
              <button
                key={cap.title}
                type="button"
                onClick={onEnterDashboard}
                data-cursor="hover"
                className="bg-[var(--cm-surface)] hover:bg-[var(--cm-surface-alt)]/45 p-6 sm:p-7 text-left flex flex-col justify-between gap-6 transition-colors cursor-pointer"
              >
                <div>
                  <h3 className="text-base font-semibold text-[var(--cm-text)] mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[var(--cm-muted)] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-[var(--cm-primary)]">
                  {cap.meta}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Campus Pulse Media Spread */}
        <section
          id="campus-pulse"
          className="max-w-6xl mx-auto px-6 md:px-8 py-14 sm:py-18 border-t border-[var(--cm-border)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)]">
              <img
                src="/src/assets/images/event_hackathon_1796741283320.jpg"
                alt="University innovation hall during an evening student hackathon"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[260px] max-h-[380px] object-cover"
              />
            </div>

            <div className="lg:col-span-5 cm-surface rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[var(--cm-text)] mb-2.5 text-balance">
                  Designed for clarity from morning lecture to evening buildathon
                </h2>
                <p className="text-sm text-[var(--cm-muted)] leading-relaxed mb-6">
                  Switch seamlessly between low-glare dark mode and crisp daylight mode whenever your schedule demands.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[var(--cm-border)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--cm-muted)]">Active Student</span>
                  <span className="font-medium text-[var(--cm-text)]">Shubham Kamble</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--cm-muted)]">Standing</span>
                  <span className="font-mono-tabular text-[var(--cm-text)]">Semester VI · CS &amp; Design</span>
                </div>
                <button
                  type="button"
                  onClick={onEnterDashboard}
                  className="w-full h-9 mt-2 inline-flex items-center justify-center gap-2 text-xs font-semibold rounded-lg bg-[var(--cm-primary)] hover:bg-[var(--cm-primary-hover)] text-white dark:text-[#111111] transition-colors cursor-pointer"
                >
                  <span>Enter Student Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-8 border-t border-[var(--cm-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--cm-muted)]">
        <div className="flex items-center gap-2.5">
          <BrandMark className="w-4 h-4 text-[var(--cm-text)]" />
          <span className="font-medium text-[var(--cm-text)]">CampusMate</span>
          <span aria-hidden="true">·</span>
          <span>Your Campus. Your World.</span>
        </div>
        <div className="flex items-center gap-6">
          <button type="button" onClick={onEnterDashboard} className="hover:text-[var(--cm-text)] transition-colors cursor-pointer">
            Dashboard
          </button>
          <button type="button" onClick={onToggleTheme} className="hover:text-[var(--cm-text)] transition-colors cursor-pointer">
            {theme === 'dark' ? 'Light theme' : 'Dark theme'}
          </button>
          <button type="button" onClick={onLockSession} className="hover:text-[var(--cm-text)] transition-colors cursor-pointer">
            Lock Screen
          </button>
        </div>
      </footer>
    </div>
  );
};
