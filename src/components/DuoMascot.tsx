import { useState } from 'react';
import { DUO_ASSETS } from '../data/modules';

interface DuoMascotProps {
  variant?: 'hero' | 'avatar' | 'compact';
  className?: string;
  alt?: string;
}

export function DuoMascot({
  variant = 'hero',
  className = '',
  alt = 'Mascote DUO do PyDuo com capuz escuro e visor verde',
}: DuoMascotProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#10151B] border border-[#1E2833] text-[#34D399] select-none ${
          variant === 'avatar' || variant === 'compact'
            ? 'rounded-2xl'
            : 'rounded-3xl'
        } ${className}`}
      >
        <svg
          viewBox="0 0 120 120"
          className={variant === 'hero' ? 'w-32 h-32' : 'w-8 h-8'}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24 68c0-24 16-42 36-42s36 18 36 42v12c0 8-6 14-14 14H38c-8 0-14-6-14-14V68Z"
            fill="#151C24"
            stroke="#2A3746"
            strokeWidth="3"
          />
          <rect
            x="34"
            y="48"
            width="52"
            height="30"
            rx="10"
            fill="#080B0E"
            stroke="#10B981"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          <path
            d="M46 58l-6 5 6 5M74 58l6 5-6 5M54 68h12"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  const framingClass =
    variant === 'avatar'
      ? 'object-cover object-[50%_30%] rounded-2xl'
      : variant === 'compact'
        ? 'object-cover object-[50%_30%] rounded-xl'
        : 'object-cover object-center rounded-3xl';

  return (
    <img
      src={DUO_ASSETS.mascotHero}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${framingClass} ${className}`}
    />
  );
}
