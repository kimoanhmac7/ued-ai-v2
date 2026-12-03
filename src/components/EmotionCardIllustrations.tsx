import React, { useId } from 'react';
import { EmotionId } from '../data/emotionCompanionData';

interface EmotionCardIllustrationProps {
  emotion: EmotionId;
}

export const EmotionCardIllustration: React.FC<EmotionCardIllustrationProps> = ({
  emotion,
}) => {
  const uid = useId().replace(/:/g, '');
  const p = `clay3d-${emotion}-${uid}`;

  return (
    <svg
      viewBox="0 0 104 104"
      className="w-[72px] h-[72px] sm:w-[78px] sm:h-[78px] overflow-visible drop-shadow-[0_10px_14px_rgba(16,43,70,0.14)]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${p}-sun`} cx="32%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFFBE0" />
          <stop offset="48%" stopColor="#FFD95E" />
          <stop offset="100%" stopColor="#E69E12" />
        </radialGradient>
        <radialGradient id={`${p}-cloud`} cx="32%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E4F2FF" />
          <stop offset="100%" stopColor="#B3D5FA" />
        </radialGradient>
        <radialGradient id={`${p}-lav`} cx="32%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#E9DDFA" />
          <stop offset="100%" stopColor="#BEA3EC" />
        </radialGradient>
        <radialGradient id={`${p}-heart`} cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFE3F0" />
          <stop offset="52%" stopColor="#F594BE" />
          <stop offset="100%" stopColor="#CA5E8F" />
        </radialGradient>
        <radialGradient id={`${p}-leaf`} cx="30%" cy="26%" r="75%">
          <stop offset="0%" stopColor="#D2FCE4" />
          <stop offset="56%" stopColor="#62C890" />
          <stop offset="100%" stopColor="#32905D" />
        </radialGradient>
        <linearGradient id={`${p}-pot`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9C7A8" />
          <stop offset="100%" stopColor="#D47E52" />
        </linearGradient>
        <radialGradient id={`${p}-cup`} cx="32%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFFBF7" />
          <stop offset="58%" stopColor="#FDD8BF" />
          <stop offset="100%" stopColor="#E09B72" />
        </radialGradient>
        <radialGradient id={`${p}-rocket`} cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F9C4E2" />
          <stop offset="100%" stopColor="#D46CA9" />
        </radialGradient>
        <radialGradient id={`${p}-planet`} cx="30%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#EFE0FF" />
          <stop offset="60%" stopColor="#B892F2" />
          <stop offset="100%" stopColor="#7E53CC" />
        </radialGradient>
      </defs>

      {/* Đổ bóng 3D mềm dưới vật thể */}
      <ellipse cx="52" cy="91" rx="26" ry="5" fill="#102B46" opacity="0.1" />

      {emotion === 'happy' && (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="48.5"
              y="7"
              width="7"
              height="13"
              rx="3.5"
              fill="#FFD152"
              transform={`rotate(${deg} 52 52)`}
            />
          ))}
          <circle cx="52" cy="52" r="26" fill={`url(#${p}-sun)`} />
          <ellipse cx="43" cy="39" rx="9" ry="4.5" transform="rotate(-18 43 39)" fill="#FFFFFF" opacity="0.65" />
          <path d="M40 50 Q44.5 44 49 50" stroke="#784600" strokeWidth="3" strokeLinecap="round" />
          <path d="M55 50 Q59.5 44 64 50" stroke="#784600" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="38" cy="56" rx="4" ry="2.2" fill="#FF9270" opacity="0.5" />
          <ellipse cx="66" cy="56" rx="4" ry="2.2" fill="#FF9270" opacity="0.5" />
          <path d="M44 59 Q52 67 60 59" stroke="#784600" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="84" cy="22" r="4.5" fill="#FFF3B0" />
        </g>
      )}

      {emotion === 'normal' && (
        <g>
          <circle cx="79" cy="24" r="9" fill="#D5EBFF" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="76" cy="21" r="2.5" fill="#FFFFFF" opacity="0.85" />
          <circle cx="24" cy="29" r="5.5" fill="#E3F2FF" stroke="#FFFFFF" strokeWidth="1.4" />
          <path
            d="M28 69 H74 C82 69 87 63 87 55 C87 47 81 42 74 42 C71 32 63 26 53 26 C42 26 33 33 31 43 C23 44 18 50 18 57 C18 64 22 69 28 69 Z"
            fill={`url(#${p}-cloud)`}
          />
          <ellipse cx="46" cy="35" rx="10" ry="4.5" fill="#FFFFFF" opacity="0.78" />
          <circle cx="43" cy="52" r="3" fill="#164B82" />
          <circle cx="60" cy="52" r="3" fill="#164B82" />
          <ellipse cx="38" cy="57" rx="3.5" ry="2" fill="#FFA4BD" opacity="0.45" />
          <ellipse cx="65" cy="57" rx="3.5" ry="2" fill="#FFA4BD" opacity="0.45" />
          <path d="M46 60 Q51.5 64 57 60" stroke="#164B82" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="61" y="64" width="24" height="17" rx="4.5" fill="#77B1EE" />
          <rect x="64" y="67" width="18" height="11" rx="2.5" fill="#FFFFFF" />
        </g>
      )}

      {emotion === 'sad' && (
        <g>
          <path
            d="M27 60 H77 C84 60 89 54 89 47 C89 40 83 35 76 35 C73 26 65 20 54 20 C43 20 34 27 32 36 C24 37 19 43 19 49 C19 55 22 60 27 60 Z"
            fill={`url(#${p}-lav)`}
          />
          <ellipse cx="47" cy="29" rx="9" ry="4" fill="#FFFFFF" opacity="0.65" />
          <path
            d="M82 20 L84.5 25 L89.5 27.5 L84.5 30 L82 35 L79.5 30 L74.5 27.5 L79.5 25 Z"
            fill="#FFE694"
          />
          <path
            d="M52 86 C52 86 33 74 33 61 C33 54 39 50 44.5 50 C48 50 50.5 52 52 55 C53.5 52 56 50 59.5 50 C65 50 71 54 71 61 C71 74 52 86 52 86 Z"
            fill={`url(#${p}-heart)`}
          />
          <ellipse
            cx="43"
            cy="58"
            rx="4"
            ry="2.2"
            transform="rotate(-25 43 58)"
            fill="#FFFFFF"
            opacity="0.72"
          />
        </g>
      )}

      {emotion === 'stressed' && (
        <g>
          <circle cx="52" cy="50" r="34" fill="#D2F3E1" opacity="0.6" />
          <path d="M52 58 L52 32" stroke="#349461" strokeWidth="4.2" strokeLinecap="round" />
          <path
            d="M52 40 C39 23, 22 26, 25 40 C28 50, 44 48, 52 40 Z"
            fill={`url(#${p}-leaf)`}
          />
          <path
            d="M52 35 C65 18, 82 21, 79 35 C76 45, 60 43, 52 35 Z"
            fill={`url(#${p}-leaf)`}
          />
          <path
            d="M52 30 C49 18, 58 12, 61 22 C63 28, 56 32, 52 30 Z"
            fill="#A6F0C6"
          />
          <path
            d="M34 57 H70 L65 82 C64.5 85, 62 86.5, 58.5 86.5 H45.5 C42 86.5, 39.5 85, 39 82 Z"
            fill={`url(#${p}-pot)`}
          />
          <rect x="30" y="52" width="44" height="8.5" rx="4.25" fill="#F9C5A3" />
          <ellipse cx="44" cy="68" rx="3" ry="7" fill="#FFFFFF" opacity="0.32" />
        </g>
      )}

      {emotion === 'tired' && (
        <g>
          <circle cx="52" cy="48" r="31" fill="#FFE2CF" opacity="0.65" />
          <rect
            x="17"
            y="47"
            width="36"
            height="28"
            rx="12"
            transform="rotate(-10 17 47)"
            fill="#FFD4BE"
          />
          <path d="M51 37 C48 31, 54 26, 51 20" stroke="#EA9A6E" strokeWidth="3" strokeLinecap="round" />
          <path d="M64 38 C61 32, 67 27, 64 21" stroke="#EA9A6E" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M78 52 C88 52, 88 68, 77 68"
            stroke="#E09B72"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M36 45 H78 L75 71 C74 78, 67 82, 57 82 C47 82, 40 78, 39 71 Z"
            fill={`url(#${p}-cup)`}
          />
          <ellipse cx="57" cy="45" rx="21" ry="5" fill="#D58652" />
          <ellipse cx="47" cy="58" rx="4" ry="8.5" fill="#FFFFFF" opacity="0.52" />
        </g>
      )}

      {emotion === 'excited' && (
        <g>
          <circle cx="77" cy="30" r="11.5" fill={`url(#${p}-planet)`} />
          <ellipse
            cx="77"
            cy="30"
            rx="19"
            ry="4.8"
            transform="rotate(-22 77 30)"
            stroke="#FFD6EA"
            strokeWidth="2.8"
          />
          <path
            d="M24 23 L26.8 28.5 L32.5 31 L26.8 33.8 L24 39.5 L21.2 33.8 L15.5 31 L21.2 28.5 Z"
            fill="#FFD452"
          />
          <g transform="rotate(-28 49 54)">
            <path d="M40 62 L31 71 L41 71 Z" fill="#9874E6" />
            <path d="M58 62 L67 71 L57 71 Z" fill="#9874E6" />
            <path
              d="M49 21 C61 32, 63 51, 59 67 H39 C35 51, 37 32, 49 21 Z"
              fill={`url(#${p}-rocket)`}
            />
            <ellipse cx="45" cy="41" rx="3" ry="8" fill="#FFFFFF" opacity="0.45" />
            <circle cx="49" cy="44" r="6.8" fill="#164B82" />
            <circle cx="47" cy="42" r="2.2" fill="#FFFFFF" opacity="0.88" />
            <path d="M43 67 L49 81 L55 67 Z" fill="#FFD15C" />
          </g>
        </g>
      )}
    </svg>
  );
};
