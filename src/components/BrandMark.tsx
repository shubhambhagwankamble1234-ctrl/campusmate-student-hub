import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-7 h-7' }) => {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.25"
      />
      <path
        d="M23.5 11.5C21.9 10.1 19.8 9.25 17.5 9.25C12.53 9.25 8.5 13.28 8.5 18.25C8.5 23.22 12.53 27.25 17.5 27.25C19.85 27.25 21.98 26.35 23.58 24.88"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="24.5" cy="18" r="2.6" fill="var(--cm-primary)" />
      <ellipse
        cx="18"
        cy="18"
        rx="13.5"
        ry="5.2"
        transform="rotate(-28 18 18)"
        stroke="var(--cm-primary)"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
    </svg>
  );
};
