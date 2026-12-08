import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface PasskeyGateProps {
  onUnlock: () => void;
}

const DEMO_CODE = '123456';

export const PasskeyGate: React.FC<PasskeyGateProps> = ({ onUnlock }) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 180);
    return () => window.clearTimeout(timer);
  }, []);

  const verifyCode = (nextDigits: string[]) => {
    const code = nextDigits.join('');
    if (code.length < 6) return;

    if (code === DEMO_CODE) {
      setError(null);
      setIsSuccess(true);
      window.setTimeout(() => {
        onUnlock();
      }, prefersReducedMotion ? 120 : 620);
    } else {
      setError('Incorrect passkey. Enter demo code 123456 to continue.');
      setShakeKey((prev) => prev + 1);
    }
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    if (isSuccess) return;
    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      const updated = [...digits];
      updated[index] = '';
      setDigits(updated);
      setError(null);
      return;
    }

    // Handle multi-digit paste or fast input
    if (cleaned.length > 1) {
      const updated = [...digits];
      for (let i = 0; i < 6 && i + index < 6; i++) {
        updated[index + i] = cleaned[i];
      }
      setDigits(updated);
      setError(null);
      const nextFocus = Math.min(5, index + cleaned.length);
      inputRefs.current[nextFocus]?.focus();
      verifyCode(updated);
      return;
    }

    const updated = [...digits];
    updated[index] = cleaned;
    setDigits(updated);
    setError(null);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    verifyCode(updated);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isSuccess) return;

    if (e.key === 'Backspace') {
      if (digits[index]) {
        const updated = [...digits];
        updated[index] = '';
        setDigits(updated);
        setError(null);
      } else if (index > 0) {
        const updated = [...digits];
        updated[index - 1] = '';
        setDigits(updated);
        setError(null);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (isSuccess) return;
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const updated = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      updated[i] = pasted[i];
    }
    setDigits(updated);
    setError(null);
    const focusIdx = Math.min(5, pasted.length - 1);
    inputRefs.current[focusIdx]?.focus();
    verifyCode(updated);
  };

  const handleFillDemo = () => {
    if (isSuccess) return;
    const demo = DEMO_CODE.split('');
    setDigits(demo);
    setError(null);
    inputRefs.current[5]?.focus();
    verifyCode(demo);
  };

  const filledCount = digits.filter(Boolean).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isSuccess ? 0 : 1, scale: isSuccess && !prefersReducedMotion ? 1.03 : 1 }}
      transition={{ duration: isSuccess ? 0.52 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen w-full overflow-hidden bg-[#08090D] text-[#F8FAFC] flex flex-col items-center justify-between px-6 py-8 select-none"
    >
      {/* Subtle violet ambient radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 45% at 50% 48%, rgba(124, 58, 237, 0.16) 0%, rgba(167, 139, 250, 0.05) 42%, transparent 72%)',
        }}
      />

      {/* Top CampusMate Brand Lockup */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center gap-3 pt-2"
      >
        <BrandMark className="w-7 h-7 text-[#F8FAFC]" />
        <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">
          CampusMate
        </span>
      </motion.header>

      {/* Center Circular Outline & Passkey Interaction */}
      <main className="relative z-10 flex items-center justify-center w-full max-w-2xl my-auto py-8">
        {/* Outer Subtle Circular Outline */}
        <motion.div
          aria-hidden="true"
          animate={
            isSuccess
              ? { scale: 1.18, opacity: 0.9, borderColor: 'rgba(167, 139, 250, 0.7)' }
              : prefersReducedMotion
                ? {}
                : { rotate: 360 }
          }
          transition={
            isSuccess
              ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
              : { duration: 48, repeat: Infinity, ease: 'linear' }
          }
          className="pointer-events-none absolute w-[330px] h-[330px] sm:w-[460px] sm:h-[460px] md:w-[520px] md:h-[520px] rounded-full border border-white/[0.08]"
          style={{
            boxShadow: isSuccess
              ? '0 0 80px rgba(167, 139, 250, 0.35), inset 0 0 60px rgba(124, 58, 237, 0.18)'
              : '0 0 60px rgba(124, 58, 237, 0.1)',
          }}
        >
          {/* Orbiting subtle violet node */}
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#A78BFA]/70 shadow-[0_0_12px_#A78BFA]" />
        </motion.div>

        {/* Secondary Concentric Hairline Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[290px] h-[290px] sm:w-[396px] sm:h-[396px] md:w-[448px] md:h-[448px] rounded-full border border-[#A78BFA]/[0.11]"
        />

        {/* Core Entry Content */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full px-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#9295A3] mb-3"
          >
            Student Access Portal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F8FAFC] leading-none mb-4 text-balance"
          >
            ENTER CAMPUSMATE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="text-sm text-[#9295A3] max-w-xs leading-relaxed mb-8"
          >
            Enter your six-digit student passkey to unlock your academic workspace.
          </motion.p>

          {/* 6-Box Passkey Input */}
          <motion.div
            key={shakeKey}
            animate={
              shakeKey > 0 && !prefersReducedMotion
                ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.4 }}
            className="flex items-center justify-center gap-2 sm:gap-3 mb-5"
            role="group"
            aria-label="Six digit campus passkey input"
          >
            {digits.map((digit, index) => {
              const isFilled = digit !== '';
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    isSuccess
                      ? {
                          scale: [1, 1.08, 1],
                          borderColor: '#A78BFA',
                        }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{
                    duration: isSuccess ? 0.35 : 0.4,
                    delay: isSuccess ? index * 0.045 : 0.24 + index * 0.04,
                  }}
                >
                  <input
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={digit}
                    aria-label={`Passkey digit ${index + 1}`}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className={`font-mono-tabular w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-semibold rounded-xl border bg-[#12131A]/90 text-[#F8FAFC] transition-all duration-150 focus:outline-none ${
                      error
                        ? 'border-rose-500/70 shadow-[0_0_18px_rgba(244,63,94,0.22)]'
                        : isSuccess
                          ? 'border-[#A78BFA] bg-[#7C3AED]/20 shadow-[0_0_24px_rgba(167,139,250,0.45)]'
                          : isFilled
                            ? 'border-[#A78BFA]/70 shadow-[0_0_16px_rgba(124,58,237,0.2)]'
                            : 'border-white/12 hover:border-white/25'
                    } focus:border-[#A78BFA] focus:shadow-[0_0_24px_rgba(167,139,250,0.42)]`}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Subtle progress indicator dots for filled digits */}
          <div className="h-6 flex items-center justify-center mb-3">
            {error ? (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-xs text-rose-400"
                role="alert"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </motion.div>
            ) : isSuccess ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs tracking-wide text-[#A78BFA]"
              >
                Access granted — opening CampusMate
              </motion.p>
            ) : (
              <p className="text-xs text-[#9295A3] tabular-nums">
                {filledCount === 0
                  ? 'Demo access code: 123456'
                  : `${filledCount} of 6 digits entered · Demo code: 123456`}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleFillDemo}
            data-cursor="hover"
            data-cursor-label="UNLOCK"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#A78BFA] hover:text-[#F8FAFC] border border-[#A78BFA]/25 hover:border-[#A78BFA]/60 rounded-lg bg-[#12131A]/70 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Auto-fill demo code (123456)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </main>

      {/* Quiet Footer Note */}
      <footer className="relative z-10 text-xs text-[#9295A3]/75 text-center">
        Interactive showcase gateway · No credentials stored or transmitted
      </footer>
    </motion.div>
  );
};
