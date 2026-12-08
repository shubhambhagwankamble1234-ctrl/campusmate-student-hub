import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Lock, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/campus';
import { BrandMark } from './BrandMark';
import { CampusOrbital3D } from './CampusOrbital3D';
import { InteractiveHover } from './InteractiveHover';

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
      {/* Subtle volumetric purple ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 cm-volumetric-beam" />

      {/* Strict 3-Zone Top Bar */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 py-6 flex items-center justify-between gap-8 border-b border-[var(--cm-border)]">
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
          <InteractiveHover variant="cta" cursorLabel="OPEN">
            <button
              type="button"
              onClick={onEnterDashboard}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[var(--cm-primary)] text-white dark:text-[#08090D] hover:opacity-90 transition-all duration-150 shadow-[0_0_24px_var(--cm-glow)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enter Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </InteractiveHover>
        </div>
      </header>

      {/* Main Hero Section */}
      <main id="hero-top" className="relative z-10">
        <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Editorial Typography Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-medium tracking-wide text-[var(--cm-primary)] mb-5"
              >
                CampusMate · Academic Operating Environment
              </motion.p>

              <h1 className="font-display font-extrabold tracking-[-0.02em] text-[clamp(3.5rem,7.2vw,6.75rem)] leading-[0.9] text-[var(--cm-text)] mb-7 text-balance">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  YOUR CAMPUS.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--cm-text)] via-[var(--cm-text)] to-[var(--cm-primary)]"
                >
                  YOUR WORLD.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[var(--cm-muted)] max-w-xl leading-relaxed mb-10"
              >
                One intelligent space to organize your academic life, discover opportunities and make your college experience better.
              </motion.p>

              {/* CTA Pair */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4"
              >
                <InteractiveHover variant="cta" cursorLabel="DISCOVER">
                  <button
                    type="button"
                    onClick={onEnterDashboard}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-xl bg-[var(--cm-text)] text-[var(--cm-bg)] hover:opacity-90 transition-all duration-150 shadow-[0_8px_30px_var(--cm-glow)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Discover CampusMate</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </InteractiveHover>

                <InteractiveHover variant="cta" cursorLabel="EXPLORE">
                  <button
                    type="button"
                    onClick={() => scrollToSection('capabilities')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium rounded-xl border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-border-strong)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Features</span>
                  </button>
                </InteractiveHover>
              </motion.div>

              {/* Subtle Quiet Utility Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.44 }}
                className="mt-12 pt-6 border-t border-[var(--cm-border)] w-full max-w-xl flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--cm-muted)]"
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
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <CampusOrbital3D />
            </motion.div>
          </div>
        </section>

        {/* Section 01: Asymmetric Editorial Capabilities Grid */}
        <section
          id="capabilities"
          className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-[var(--cm-border)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--cm-primary)] mb-3">
                01. Core Architecture
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--cm-text)] text-balance">
                Built around the rhythm of a semester
              </h2>
            </div>
            <p className="text-sm text-[var(--cm-muted)] max-w-md leading-relaxed">
              Every module eliminates friction between lectures, deadlines, and campus life without visual noise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Wide Marquee Capability Card */}
            <InteractiveHover
              variant="section"
              cursorLabel="EXPLORE"
              className="md:col-span-2"
            >
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                onClick={onEnterDashboard}
                className="cm-surface rounded-2xl p-7 sm:p-9 flex flex-col justify-between min-h-[260px] h-full cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[var(--cm-muted)] mb-5">
                    <span>01 · Academic Scheduling</span>
                    <span className="font-mono-tabular text-[var(--cm-primary)]">92.4% Attendance</span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-[var(--cm-text)] mb-3">
                    Weekly Timetable &amp; Room Precision
                  </h3>
                  <p className="text-sm text-[var(--cm-muted)] max-w-xl leading-relaxed">
                    Navigate lectures, design studios, and laboratory sessions across the week with instant classroom visibility, syllabus notes, and live attendance tracking.
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[var(--cm-border)] flex flex-wrap items-center gap-6 text-xs font-mono-tabular text-[var(--cm-muted)]">
                  <span>09:00 CS-301 · LH-204</span>
                  <span>10:45 DES-205 · Studio 4B</span>
                  <span>14:00 CS-304 · Turing Lab 3</span>
                </div>
              </motion.article>
            </InteractiveHover>

            {/* Secondary Capability Card */}
            <InteractiveHover variant="section" cursorLabel="VIEW">
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                onClick={onEnterDashboard}
                className="cm-surface rounded-2xl p-7 sm:p-9 flex flex-col justify-between min-h-[260px] h-full cursor-pointer"
              >
                <div>
                  <p className="text-xs text-[var(--cm-muted)] mb-5">02 · Deliverable Triage</p>
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--cm-text)] mb-3">
                    Assignments Without Surprises
                  </h3>
                  <p className="text-sm text-[var(--cm-muted)] leading-relaxed">
                    Track pending, completed, and overdue submissions with estimated focus hours and one-click completion updates.
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[var(--cm-border)] flex items-center justify-between text-xs font-mono-tabular">
                  <span className="text-[var(--cm-muted)]">Active queue</span>
                  <span className="text-[var(--cm-primary)]">3 Pending · 1 Overdue</span>
                </div>
              </motion.article>
            </InteractiveHover>

            {/* Third Card */}
            <InteractiveHover variant="section" cursorLabel="OPEN">
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                onClick={onEnterDashboard}
                className="cm-surface rounded-2xl p-7 sm:p-9 flex flex-col justify-between min-h-[240px] h-full cursor-pointer"
              >
                <div>
                  <p className="text-xs text-[var(--cm-muted)] mb-5">03 · Deep Work Cadence</p>
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--cm-text)] mb-3">
                    Study Planner &amp; Focus Timer
                  </h3>
                  <p className="text-sm text-[var(--cm-muted)] leading-relaxed">
                    Structure daily study goals with live progress indicators and an integrated 25-minute focus timer.
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[var(--cm-border)] text-xs font-mono-tabular text-[var(--cm-muted)]">
                  14.5 / 18.5 hrs logged this week
                </div>
              </motion.article>
            </InteractiveHover>

            {/* Fourth Wide Card */}
            <InteractiveHover
              variant="section"
              cursorLabel="DISCOVER"
              className="md:col-span-2"
            >
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="cm-surface rounded-2xl p-7 sm:p-9 flex flex-col justify-between min-h-[240px] h-full"
              >
                <div>
                  <p className="text-xs text-[var(--cm-muted)] mb-5">04 · Community Utility</p>
                  <h3 className="text-2xl font-semibold tracking-tight text-[var(--cm-text)] mb-3">
                    Campus Events &amp; Lost &amp; Found Registry
                  </h3>
                  <p className="text-sm text-[var(--cm-muted)] max-w-xl leading-relaxed">
                    Discover buildathons, design workshops, and symposia with single-click registration, alongside a searchable campus-wide recovery desk for misplaced gear.
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[var(--cm-border)] flex items-center justify-between text-xs text-[var(--cm-muted)]">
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
            </InteractiveHover>
          </div>
        </section>

        {/* Section 02: Campus Pulse Media Spread */}
        <section
          id="campus-pulse"
          className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-[var(--cm-border)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[var(--cm-border)] bg-[var(--cm-surface)]">
              <img
                src="/src/assets/images/event_hackathon_1796741283320.jpg"
                alt="University innovation hall during an evening student hackathon"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[280px] max-h-[420px] object-cover"
              />
            </div>

            <div className="lg:col-span-5 cm-surface rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--cm-primary)] mb-4">
                  02. Campus Pulse
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-[var(--cm-text)] mb-4 text-balance">
                  Designed for clarity from morning lecture to midnight buildathon
                </h2>
                <p className="text-sm text-[var(--cm-muted)] leading-relaxed mb-6">
                  Switch effortlessly between deep-focus dark mode for late-night engineering and crisp daylight mode for afternoon studio critiques. Your preferences stay synced locally.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--cm-border)]">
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
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-[var(--cm-primary)] text-white dark:text-[#08090D] hover:opacity-90 transition-all duration-150 cursor-pointer"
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
          className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-[var(--cm-border)] text-center"
        >
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--cm-primary)] mb-4">
            Ready When You Are
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[var(--cm-text)] mb-6 text-balance">
            STEP INSIDE YOUR CAMPUS WORKSPACE
          </h2>
          <p className="text-sm sm:text-base text-[var(--cm-muted)] max-w-lg mx-auto mb-8 leading-relaxed">
            Explore the full interactive dashboard, weekly timetable, assignment tracker, events directory, lost &amp; found registry, and study planner.
          </p>
          <div className="inline-block">
            <InteractiveHover variant="cta" cursorLabel="DISCOVER">
              <button
                type="button"
                onClick={onEnterDashboard}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-xl bg-[var(--cm-text)] text-[var(--cm-bg)] hover:opacity-90 transition-all duration-150 shadow-[0_12px_36px_var(--cm-glow)] cursor-pointer"
              >
                <span>Launch Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </InteractiveHover>
          </div>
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
