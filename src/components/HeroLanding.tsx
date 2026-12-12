import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Lock, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/campus';
import { BrandMark } from './BrandMark';
import { CampusOrbital3D } from './CampusOrbital3D';

interface HeroLandingProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onEnterDashboard: () => void;
  onLockSession: () => void;
}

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
      {/* Subtle ambient lighting on landing view */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 cm-volumetric-beam opacity-80" />

      {/* Top Bar */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-8 border-b border-[var(--cm-border)]">
        <a
          href="#hero-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[var(--cm-text)] whitespace-nowrap shrink-0"
        >
          <BrandMark className="w-6 h-6" />
          <span>CampusMate</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--cm-muted)]">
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
          <button
            type="button"
            onClick={() => scrollToSection('workspace-entry')}
            className="hover:text-[var(--cm-text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Workspace
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onEnterDashboard}
            className="inline-flex items-center gap-2 h-9 px-4 text-xs sm:text-sm font-medium rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#090A0F] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Enter Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main id="hero-top" className="relative z-10">
        <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Editorial Typography Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-medium tracking-wide text-[var(--cm-primary)] mb-5"
              >
                CampusMate · Academic Operating Environment
              </motion.p>

              <h1 className="font-display font-extrabold tracking-[-0.02em] text-[clamp(3.4rem,7vw,6.5rem)] leading-[0.92] text-[var(--cm-text)] mb-6 text-balance">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  YOUR CAMPUS.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--cm-text)] via-[var(--cm-text)] to-[var(--cm-primary)]"
                >
                  YOUR WORLD.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[var(--cm-muted)] max-w-xl leading-relaxed mb-9"
              >
                One calm, organized workspace to manage your schedule, track deadlines, discover campus opportunities, and stay focused every semester.
              </motion.p>

              {/* CTA Pair */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={onEnterDashboard}
                  className="inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold rounded-lg bg-[var(--cm-text)] text-[var(--cm-bg)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('capabilities')}
                  className="inline-flex items-center gap-2 h-11 px-6 text-sm font-medium rounded-lg border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Features</span>
                </button>
              </motion.div>

              {/* Quiet Utility Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.38 }}
                className="mt-12 pt-5 border-t border-[var(--cm-border)] w-full max-w-xl flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--cm-muted)]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular">6 Core Modules</span>
                  <span aria-hidden="true">·</span>
                  <span>Timetable, Assignments, Events &amp; Study Focus</span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--cm-text)] transition-colors cursor-pointer"
                  >
                    {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                    <span>{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLockSession}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--cm-text)] transition-colors cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Passkey gate</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Abstract 3D-Inspired Campus Element Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <CampusOrbital3D />
            </motion.div>
          </div>
        </section>

        {/* Section 01: Clean Capabilities Grid */}
        <section
          id="capabilities"
          className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 border-t border-[var(--cm-border)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--cm-primary)] mb-2.5">
                01. Core Architecture
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--cm-text)] text-balance">
                Built around the rhythm of a semester
              </h2>
            </div>
            <p className="text-sm text-[var(--cm-muted)] max-w-md leading-relaxed">
              Every module eliminates friction between lectures, deadlines, and campus life without visual noise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              onClick={onEnterDashboard}
              data-cursor="hover"
              className="md:col-span-2 cm-surface cm-surface-interactive rounded-xl p-7 flex flex-col justify-between min-h-[240px] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[var(--cm-muted)] mb-4">
                  <span>01 · Academic Scheduling</span>
                  <span className="font-mono-tabular text-[var(--cm-primary)]">92.4% Attendance</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--cm-text)] mb-2.5">
                  Weekly Timetable &amp; Room Precision
                </h3>
                <p className="text-sm text-[var(--cm-muted)] max-w-xl leading-relaxed">
                  Navigate lectures, design studios, and laboratory sessions across the week with instant classroom visibility, syllabus notes, and attendance tracking.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-[var(--cm-border)] flex flex-wrap items-center gap-6 text-xs font-mono-tabular text-[var(--cm-muted)]">
                <span>09:00 CS-301 · LH-204</span>
                <span>10:45 DES-205 · Studio 4B</span>
                <span>14:00 CS-304 · Turing Lab 3</span>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              onClick={onEnterDashboard}
              data-cursor="hover"
              className="cm-surface cm-surface-interactive rounded-xl p-7 flex flex-col justify-between min-h-[240px] cursor-pointer"
            >
              <div>
                <p className="text-xs text-[var(--cm-muted)] mb-4">02 · Deliverable Triage</p>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--cm-text)] mb-2.5">
                  Assignments Without Surprises
                </h3>
                <p className="text-sm text-[var(--cm-muted)] leading-relaxed">
                  Track pending, completed, and overdue submissions with estimated focus hours and one-click completion updates.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-[var(--cm-border)] flex items-center justify-between text-xs font-mono-tabular">
                <span className="text-[var(--cm-muted)]">Active queue</span>
                <span className="text-[var(--cm-primary)]">3 Pending · 1 Overdue</span>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              onClick={onEnterDashboard}
              data-cursor="hover"
              className="cm-surface cm-surface-interactive rounded-xl p-7 flex flex-col justify-between min-h-[220px] cursor-pointer"
            >
              <div>
                <p className="text-xs text-[var(--cm-muted)] mb-4">03 · Deep Work Cadence</p>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--cm-text)] mb-2.5">
                  Study Planner &amp; Focus Timer
                </h3>
                <p className="text-sm text-[var(--cm-muted)] leading-relaxed">
                  Structure daily study goals with progress bars and an integrated 25-minute Pomodoro timer.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-[var(--cm-border)] text-xs font-mono-tabular text-[var(--cm-muted)]">
                14.5 / 18.5 hrs logged this week
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="md:col-span-2 cm-surface rounded-xl p-7 flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <p className="text-xs text-[var(--cm-muted)] mb-4">04 · Community Utility</p>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--cm-text)] mb-2.5">
                  Campus Events &amp; Lost &amp; Found Registry
                </h3>
                <p className="text-sm text-[var(--cm-muted)] max-w-xl leading-relaxed">
                  Discover buildathons, design workshops, and symposia with single-click registration, alongside a searchable campus-wide recovery desk for misplaced gear.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-[var(--cm-border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--cm-muted)]">
                <span>AetherHack 2026 · Design Studio Workshop · Robotics Showcase</span>
                <button
                  type="button"
                  onClick={onEnterDashboard}
                  className="inline-flex items-center gap-1 font-medium text-[var(--cm-primary)] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Open workspace</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Section 02: Campus Pulse Media Spread */}
        <section
          id="campus-pulse"
          className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 border-t border-[var(--cm-border)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)]">
              <img
                src="/src/assets/images/event_hackathon_1796741283320.jpg"
                alt="University innovation hall during an evening student hackathon"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[280px] max-h-[400px] object-cover"
              />
            </div>

            <div className="lg:col-span-5 cm-surface rounded-xl p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--cm-primary)] mb-3">
                  02. Campus Pulse
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-[var(--cm-text)] mb-3 text-balance">
                  Designed for clarity from morning lecture to midnight buildathon
                </h2>
                <p className="text-sm text-[var(--cm-muted)] leading-relaxed mb-6">
                  Switch effortlessly between low-glare dark mode for late-night engineering and crisp daylight mode for afternoon studio critiques.
                </p>
              </div>

              <div className="space-y-3.5 pt-5 border-t border-[var(--cm-border)]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--cm-muted)]">Active Student Profile</span>
                  <span className="font-medium text-[var(--cm-text)]">Shubham Kamble</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--cm-muted)]">Semester Standing</span>
                  <span className="font-mono-tabular text-[var(--cm-text)]">Semester VI · CS &amp; Design</span>
                </div>
                <button
                  type="button"
                  onClick={onEnterDashboard}
                  className="w-full h-10 mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#090A0F] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Enter Student Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Workspace Entry Banner */}
        <section
          id="workspace-entry"
          className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 border-t border-[var(--cm-border)] text-center"
        >
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--cm-primary)] mb-3">
            Ready When You Are
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--cm-text)] mb-5 text-balance">
            STEP INSIDE YOUR CAMPUS WORKSPACE
          </h2>
          <p className="text-sm sm:text-base text-[var(--cm-muted)] max-w-lg mx-auto mb-8 leading-relaxed">
            Explore the dashboard, weekly timetable, assignment tracker, events directory, lost &amp; found registry, and study planner.
          </p>
          <button
            type="button"
            onClick={onEnterDashboard}
            className="inline-flex items-center gap-2 h-11 px-7 text-sm font-semibold rounded-lg bg-[var(--cm-text)] text-[var(--cm-bg)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Launch Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-8 border-t border-[var(--cm-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--cm-muted)]">
        <div className="flex items-center gap-2.5">
          <BrandMark className="w-5 h-5 text-[var(--cm-text)]" />
          <span className="font-medium text-[var(--cm-text)]">CampusMate</span>
          <span aria-hidden="true">·</span>
          <span>Your Campus. Your World.</span>
        </div>
        <div className="flex items-center gap-6">
          <button type="button" onClick={onEnterDashboard} className="hover:text-[var(--cm-text)] transition-colors cursor-pointer">
            Dashboard
          </button>
          <button type="button" onClick={onToggleTheme} className="hover:text-[var(--cm-text)] transition-colors cursor-pointer">
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button type="button" onClick={onLockSession} className="hover:text-[var(--cm-text)] transition-colors cursor-pointer">
            Lock Screen
          </button>
        </div>
      </footer>
    </div>
  );
};
