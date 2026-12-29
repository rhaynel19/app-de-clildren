import React from 'react';
import { Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export type TrinaMood = 'happy' | 'cheering' | 'curious' | 'calm' | 'encouraging';

interface TrinaMascotProps {
  mood?: TrinaMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  showSpeakButton?: boolean;
  className?: string;
}

export const TrinaMascot: React.FC<TrinaMascotProps> = ({
  mood = 'happy',
  message,
  size = 'md',
  showSpeakButton = true,
  className = '',
}) => {
  const { speak, chime } = useApp();

  const dimensions =
    size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24';

  const renderMouth = () => {
    if (mood === 'cheering') {
      return <path d="M48 68 Q60 80 72 68 Z" fill="#E11D48" stroke="#1E293B" strokeWidth="2.5" />;
    }
    if (mood === 'curious') {
      return <ellipse cx="60" cy="70" rx="5" ry="6" fill="#1E293B" />;
    }
    if (mood === 'calm') {
      return <path d="M51 69 Q60 74 69 69" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />;
    }
    return <path d="M49 67 Q60 77 71 67" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />;
  };

  const renderEyes = () => {
    if (mood === 'cheering') {
      return (
        <>
          <path d="M43 56 Q48 50 53 56" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M67 56 Q72 50 77 56" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <circle cx="48" cy="56" r="4.5" fill="#1E293B" />
        <circle cx="49.5" cy="54.5" r="1.5" fill="#FFFFFF" />
        <circle cx="72" cy="56" r="4.5" fill="#1E293B" />
        <circle cx="73.5" cy="54.5" r="1.5" fill="#FFFFFF" />
      </>
    );
  };

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      <div className={`${dimensions} shrink-0 animate-gentle-float`}>
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm" aria-label="Trina la pequeña exploradora">
          {/* Explorer backpack */}
          <rect x="20" y="76" width="80" height="30" rx="14" fill="#0EA5E9" stroke="#1E293B" strokeWidth="3" />
          {/* Body / shirt */}
          <path d="M30 85 Q60 76 90 85 L94 112 L26 112 Z" fill="#FF7A2F" stroke="#1E293B" strokeWidth="3" />
          {/* Scarf */}
          <path d="M38 82 Q60 93 82 82 L78 92 Q60 100 42 92 Z" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.5" />
          {/* Ears */}
          <circle cx="28" cy="58" r="9" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
          <circle cx="92" cy="58" r="9" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
          {/* Head */}
          <circle cx="60" cy="58" r="30" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
          {/* Cheeks */}
          <circle cx="39" cy="64" r="5" fill="#FDA4AF" opacity="0.7" />
          <circle cx="81" cy="64" r="5" fill="#FDA4AF" opacity="0.7" />
          {renderEyes()}
          {renderMouth()}
          {/* Explorer Hat */}
          <ellipse cx="60" cy="34" rx="38" ry="8" fill="#14B88A" stroke="#1E293B" strokeWidth="3" />
          <path d="M33 34 C35 14, 85 14, 87 34 Z" fill="#14B88A" stroke="#1E293B" strokeWidth="3" />
          {/* Trin∆lize Delta Emblem on Hat */}
          <polygon points="60,18 52,30 68,30" fill="#FBBF24" stroke="#1E293B" strokeWidth="2" />
          {/* Waving hand when cheering */}
          {mood === 'cheering' && (
            <circle cx="102" cy="74" r="8" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.5" />
          )}
        </svg>
      </div>

      {message && (
        <div className="relative bg-white border-2 border-[#E2E8F0] rounded-3xl px-4 py-3 shadow-sm max-w-xl flex items-center gap-3">
          <p className="text-[#1E293B] font-semibold text-base sm:text-lg leading-snug">{message}</p>
          {showSpeakButton && (
            <button
              type="button"
              onClick={() => {
                chime('tap');
                speak(message);
              }}
              className="shrink-0 w-10 h-10 rounded-2xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2596FF] flex items-center justify-center border border-[#BFDBFE] tactile-btn cursor-pointer"
              title="Escuchar a Trina"
              aria-label="Escuchar a Trina"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
