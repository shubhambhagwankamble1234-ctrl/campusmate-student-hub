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
    }, 150);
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
      }, prefersReducedMotion ? 100 : 420);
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
      animate={{ opacity: isSuccess ? 0 : 1 }}
      transition={{ duration: isSuccess ? 0.38 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen w-full bg-[#111111] text-white flex flex-col items-center justify-between px-6 py-8 select-none"
    >
      {/* Top Brand Lockup */}
      <header className="flex items-center gap-2.5 pt-2">
        <BrandMark className="w-6 h-6 text-white" />
        <span className="text-[15px] font-semibold tracking-tight text-white">
          CampusMate
        </span>
      </header>

      {/* Clean Centered Passkey Entry */}
      <main className="w-full max-w-md my-auto py-8 flex flex-col items-center text-center">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-2">
          Enter CampusMate
        </h1>

        <p className="text-sm text-[#A3A3A3] max-w-xs leading-relaxed mb-8">
          Enter your six-digit student passkey to unlock your workspace.
        </p>

        <motion.div
          key={shakeKey}
          animate={
            shakeKey > 0 && !prefersReducedMotion
              ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.35 }}
          className="flex items-center justify-center gap-2 sm:gap-2.5 mb-5"
          role="group"
          aria-label="Six digit campus passkey input"
        >
          {digits.map((digit, index) => {
            const isFilled = digit !== '';
            return (
              <input
                key={index}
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
                className={`font-mono-tabular w-11 h-12 sm:w-12 sm:h-13 text-center text-lg font-semibold rounded-xl border bg-[#1C1C1C] text-white transition-colors duration-150 focus:outline-none ${
                  error
                    ? 'border-rose-500/80'
                    : isSuccess
                      ? 'border-[#FB923C] bg-[#431F0A]'
                      : isFilled
                        ? 'border-[#FB923C]/70'
                        : 'border-[#333333] hover:border-[#525252]'
                } focus:border-[#FB923C]`}
              />
            );
          })}
        </motion.div>

        <div className="h-6 flex items-center justify-center mb-4">
          {error ? (
            <div className="flex items-center gap-1.5 text-xs text-rose-400" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          ) : isSuccess ? (
            <p className="text-xs text-[#FB923C]">
              Access granted — opening CampusMate
            </p>
          ) : (
            <p className="text-xs text-[#A3A3A3] tabular-nums">
              {filledCount === 0
                ? 'Demo passkey: 123456'
                : `${filledCount} of 6 digits entered · Demo: 123456`}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleFillDemo}
          data-cursor="hover"
          className="inline-flex items-center gap-2 h-9 px-4 text-xs font-medium text-[#FB923C] hover:text-white border border-[#333333] hover:border-[#FB923C]/60 rounded-lg bg-[#1C1C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Auto-fill demo code (123456)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </main>

      <footer className="text-xs text-[#A3A3A3]/70 text-center">
        Interactive showcase gateway · No credentials stored or transmitted
      </footer>
    </motion.div>
  );
};
