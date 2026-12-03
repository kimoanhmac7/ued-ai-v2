import React, { useEffect, useId, useState } from 'react';
import { EmotionId } from '../data/emotionCompanionData';

interface EmotionDecorationsProps {
  emotion: EmotionId | null;
  subtle?: boolean;
}

const ORB_PALETTES: Record<EmotionId | 'default', { topLeft: string; bottomRight: string; centerGlow: string }> = {
  default: {
    topLeft: 'rgba(130, 194, 255, 0.42)',
    bottomRight: 'rgba(255, 221, 145, 0.3)',
    centerGlow: 'rgba(186, 222, 255, 0.35)',
  },
  happy: {
    topLeft: 'rgba(255, 214, 94, 0.48)',
    bottomRight: 'rgba(255, 232, 148, 0.42)',
    centerGlow: 'rgba(255, 224, 130, 0.32)',
  },
  normal: {
    topLeft: 'rgba(138, 200, 255, 0.44)',
    bottomRight: 'rgba(173, 219, 255, 0.4)',
    centerGlow: 'rgba(195, 229, 255, 0.34)',
  },
  sad: {
    topLeft: 'rgba(194, 168, 248, 0.44)',
    bottomRight: 'rgba(218, 196, 255, 0.38)',
    centerGlow: 'rgba(214, 198, 250, 0.32)',
  },
  stressed: {
    topLeft: 'rgba(132, 219, 173, 0.42)',
    bottomRight: 'rgba(171, 234, 200, 0.36)',
    centerGlow: 'rgba(182, 236, 207, 0.3)',
  },
  tired: {
    topLeft: 'rgba(255, 186, 148, 0.44)',
    bottomRight: 'rgba(255, 212, 180, 0.38)',
    centerGlow: 'rgba(255, 206, 174, 0.3)',
  },
  excited: {
    topLeft: 'rgba(247, 166, 214, 0.46)',
    bottomRight: 'rgba(196, 164, 248, 0.42)',
    centerGlow: 'rgba(235, 188, 238, 0.32)',
  },
};

export const EmotionDecorations: React.FC<EmotionDecorationsProps> = ({
  emotion,
  subtle = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (subtle) return;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 12;
      setParallax({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [subtle]);

  const activeKey = emotion ?? 'default';
  const palette = ORB_PALETTES[activeKey];
  const activeTheme = emotion ?? 'normal';

  const bgLayerStyle = subtle
    ? undefined
    : {
        transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
        transition: 'transform 260ms ease-out',
      };

  const midLayerStyle = subtle
    ? undefined
    : {
        transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        transition: 'transform 200ms ease-out',
      };

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        subtle ? 'opacity-40' : 'opacity-95'
      }`}
      aria-hidden="true"
    >
      {/* LỚP 1 — LỚP NỀN: Ánh sáng khuếch tán mềm nhiều vùng */}
      <div className="absolute inset-0" style={bgLayerStyle}>
        <div
          className="absolute -top-20 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-colors duration-700"
          style={{ background: palette.topLeft }}
        />
        <div
          className="absolute -bottom-24 -right-20 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full blur-3xl transition-colors duration-700"
          style={{ background: palette.bottomRight }}
        />
        <div
          className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-70 transition-colors duration-700"
          style={{ background: palette.centerGlow }}
        />
      </div>

      {/* LỚP 2 — LỚP TRUNG GIAN: Mây 3D, bong bóng kính, sách, sao & vật thể theo cảm xúc ở hai bên và các góc */}
      <div className="relative w-full h-full" style={midLayerStyle}>
        {/* Chi tiết chung tạo chiều sâu ở 2 bên: bong bóng trong suốt & ngôi sao nhỏ */}
        <svg
          viewBox="0 0 120 120"
          className="hidden sm:block absolute top-16 right-[14%] w-16 h-16 emotion-drift"
          fill="none"
        >
          <circle cx="52" cy="52" r="24" fill="#FFFFFF" fillOpacity="0.26" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.6" />
          <path d="M40 40 A14 14 0 0 1 56 34" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <circle cx="92" cy="80" r="9" fill="#FFFFFF" fillOpacity="0.3" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.2" />
        </svg>

        <svg
          viewBox="0 0 90 90"
          className="hidden md:block absolute bottom-20 left-[12%] w-14 h-14 emotion-float"
          fill="none"
        >
          <circle cx="42" cy="44" r="18" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M33 35 A10 10 0 0 1 44 30" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        </svg>

        {/* Đám mây 3D mềm góc trên phải (trừ khi theme tired đã có hoàng hôn góc trên phải) */}
        {activeTheme !== 'tired' && (
          <svg
            viewBox="0 0 200 120"
            className="hidden sm:block absolute top-8 -right-4 w-40 sm:w-48 emotion-sway opacity-85"
            fill="none"
          >
            <defs>
              <radialGradient id={`${uid}-cloudTopR`} cx="35%" cy="25%" r="75%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E1EFFD" />
              </radialGradient>
            </defs>
            <path
              d="M34 88 H152 C166 88 176 77 176 64 C176 51 165 41 152 40 C145 22 128 11 107 11 C85 11 67 24 61 42 C45 43 32 55 32 70 C32 79 33 88 34 88 Z"
              fill={`url(#${uid}-cloudTopR)`}
            />
          </svg>
        )}

        {/* Quyển sách nhỏ 3D lơ lửng phía dưới trái (khi không trùng góc dưới trái của theme) */}
        {!subtle && activeTheme !== 'happy' && activeTheme !== 'tired' && (
          <svg
            viewBox="0 0 110 90"
            className="hidden lg:block absolute bottom-10 left-5 w-20 h-16 emotion-sway opacity-85"
            fill="none"
          >
            <g transform="rotate(-12 55 45)">
              <rect x="18" y="24" width="72" height="48" rx="9" fill="#82B9F0" />
              <rect x="23" y="28" width="30" height="38" rx="4" fill="#FFFFFF" />
              <rect x="57" y="28" width="28" height="38" rx="4" fill="#F2F7FD" />
              <path d="M55 27 V67" stroke="#5D98D8" strokeWidth="2.5" />
            </g>
          </svg>
        )}

        {/* CHI TIẾT RIÊNG THEO 6 CẢM XÚC */}
        {activeTheme === 'happy' && (
          <>
            {/* Ánh nắng & tia sáng góc trên trái */}
            <svg
              viewBox="0 0 200 200"
              className="absolute -top-8 -left-8 w-44 h-44 sm:w-52 sm:h-52 emotion-sway"
              fill="none"
            >
              <circle cx="62" cy="62" r="46" fill="#FFE082" opacity="0.55" />
              <circle cx="62" cy="62" r="27" fill="#FFD152" opacity="0.92" />
              <ellipse cx="52" cy="50" rx="8" ry="4" fill="#FFFFFF" opacity="0.6" />
              <path
                d="M62 104 L106 158 M90 86 L158 122 M106 58 L178 66"
                stroke="#F5C443"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.32"
              />
            </svg>

            {/* Hoa hướng dương 3D góc dưới trái */}
            <svg
              viewBox="0 0 130 130"
              className="hidden sm:block absolute bottom-6 left-5 w-24 h-24 sm:w-28 sm:h-28 emotion-sway"
              fill="none"
            >
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
                <ellipse
                  key={d}
                  cx="65"
                  cy="34"
                  rx="7.5"
                  ry="17"
                  fill="#F9CA45"
                  transform={`rotate(${d} 65 65)`}
                />
              ))}
              <circle cx="65" cy="65" r="18" fill="#9A6228" />
              <circle cx="60" cy="60" r="4" fill="#BD803F" opacity="0.6" />
            </svg>

            {/* Bướm nhỏ & hạt sáng góc phải */}
            <svg
              viewBox="0 0 160 160"
              className="absolute bottom-14 right-6 w-28 h-28 sm:w-32 sm:h-32 emotion-float"
              fill="none"
            >
              <ellipse cx="64" cy="70" rx="16" ry="11" transform="rotate(-24 64 70)" fill="#FFE08A" />
              <ellipse cx="90" cy="70" rx="16" ry="11" transform="rotate(24 90 70)" fill="#FFD166" />
              <rect x="75" y="59" width="4.5" height="24" rx="2.25" fill="#B57B00" />
              <circle cx="122" cy="40" r="5" fill="#F7C948" className="emotion-twinkle" />
              <circle cx="30" cy="112" r="4" fill="#F7C948" className="emotion-twinkle" />
              <path
                d="M116 108 L119 114 L125 117 L119 120 L116 126 L113 120 L107 117 L113 114 Z"
                fill="#FFD86B"
                className="emotion-twinkle"
              />
            </svg>
          </>
        )}

        {activeTheme === 'normal' && (
          <>
            {/* Đám mây trắng 3D góc trên trái */}
            <svg
              viewBox="0 0 200 120"
              className="absolute top-10 left-3 w-36 sm:w-48 emotion-sway"
              fill="none"
            >
              <defs>
                <radialGradient id={`${uid}-cloudL`} cx="35%" cy="25%" r="75%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#D8ECFF" />
                </radialGradient>
              </defs>
              <path
                d="M32 88 H148 C162 88 172 77 172 64 C172 51 161 41 148 40 C141 22 124 11 103 11 C81 11 63 24 57 42 C41 43 28 55 28 70 C28 79 30 88 32 88 Z"
                fill={`url(#${uid}-cloudL)`}
              />
            </svg>

            {/* Sách nhỏ & bong bóng trong suốt góc dưới phải */}
            <svg
              viewBox="0 0 160 160"
              className="absolute bottom-8 right-6 w-28 h-28 sm:w-36 sm:h-36 emotion-float"
              fill="none"
            >
              <circle cx="44" cy="44" r="16" fill="#D5EAFF" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="114" cy="36" r="10" fill="#E3F2FF" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="1.6" />
              <g transform="rotate(8 82 104)">
                <rect x="50" y="82" width="64" height="44" rx="9" fill="#82B9F0" />
                <rect x="56" y="87" width="24" height="34" rx="4" fill="#FFFFFF" />
                <rect x="84" y="87" width="24" height="34" rx="4" fill="#F0F6FD" />
              </g>
            </svg>
          </>
        )}

        {activeTheme === 'sad' && (
          <>
            {/* Đám mây lavender mềm góc trái */}
            <svg
              viewBox="0 0 200 120"
              className="absolute top-12 left-3 w-36 sm:w-48 emotion-sway"
              fill="none"
            >
              <defs>
                <radialGradient id={`${uid}-lavCloud`} cx="35%" cy="25%" r="75%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E6D9FC" />
                </radialGradient>
              </defs>
              <path
                d="M32 86 H148 C161 86 172 75 172 62 C172 49 161 39 148 38 C141 21 124 10 103 10 C81 10 63 23 57 40 C41 41 28 53 28 68 C28 77 30 86 32 86 Z"
                fill={`url(#${uid}-lavCloud)`}
              />
            </svg>

            {/* Trái tim nhỏ & những ngôi sao dịu nhẹ góc phải */}
            <svg
              viewBox="0 0 160 160"
              className="absolute bottom-10 right-6 w-28 h-28 sm:w-36 sm:h-36 emotion-float"
              fill="none"
            >
              <path
                d="M82 108 C82 108 54 90 54 71 C54 61 62 55 70 55 C75 55 79 58 82 62 C85 58 89 55 94 55 C102 55 110 61 110 71 C110 90 82 108 82 108 Z"
                fill="#E3C7F7"
                opacity="0.92"
              />
              <path
                d="M126 34 L129 41 L136 44 L129 47 L126 54 L123 47 L116 44 L123 41 Z"
                fill="#FFE599"
                className="emotion-twinkle"
              />
              <path
                d="M38 42 L40.5 48 L46.5 50.5 L40.5 53 L38 59 L35.5 53 L29.5 50.5 L35.5 48 Z"
                fill="#FFE599"
                className="emotion-twinkle"
                style={{ animationDelay: '1.1s' }}
              />
            </svg>
          </>
        )}

        {activeTheme === 'stressed' && (
          <>
            {/* Lá cây xanh thư giãn góc trên trái */}
            <svg
              viewBox="0 0 180 180"
              className="absolute top-8 left-3 w-36 h-36 sm:w-44 sm:h-44 emotion-sway"
              fill="none"
            >
              <path
                d="M28 134 C42 80, 82 46, 130 40 C122 86, 86 122, 28 134 Z"
                fill="#97E1B8"
                opacity="0.82"
              />
              <path
                d="M28 134 C56 106, 86 80, 114 52"
                stroke="#3EA06D"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.52"
              />
            </svg>

            {/* Chậu cây 3D góc dưới phải */}
            <svg
              viewBox="0 0 140 140"
              className="hidden sm:block absolute bottom-8 right-7 w-24 h-24 sm:w-28 sm:h-28 emotion-float"
              fill="none"
            >
              <path d="M70 82 L70 46" stroke="#369663" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M70 60 C52 42, 34 48, 38 62 C42 74, 62 68, 70 60 Z" fill="#77D4A0" />
              <path d="M70 54 C88 36, 106 42, 102 56 C98 68, 78 62, 70 54 Z" fill="#5EC08A" />
              <path d="M48 80 H92 L86 112 H54 Z" fill="#E69A72" />
              <rect x="44" y="75" width="52" height="9" rx="4.5" fill="#F7C2A2" />
            </svg>
          </>
        )}

        {activeTheme === 'tired' && (
          <>
            {/* Ánh hoàng hôn ấm áp góc trên phải */}
            <svg
              viewBox="0 0 200 200"
              className="absolute -top-8 -right-8 w-44 h-44 sm:w-52 sm:h-52 emotion-sway"
              fill="none"
            >
              <circle cx="132" cy="64" r="56" fill="#FFD1B3" opacity="0.58" />
              <circle cx="132" cy="64" r="32" fill="#FFB892" opacity="0.72" />
            </svg>

            {/* Gối mềm & đám mây ấm áp góc dưới trái */}
            <svg
              viewBox="0 0 170 130"
              className="hidden sm:block absolute bottom-6 left-5 w-36 h-28 emotion-float"
              fill="none"
            >
              <rect
                x="22"
                y="42"
                width="74"
                height="50"
                rx="20"
                transform="rotate(-8 22 42)"
                fill="#FFD5BE"
                opacity="0.92"
              />
              <path
                d="M74 104 H142 C150 104 156 97 156 89 C156 81 149 75 141 74 C136 64 125 58 113 58 C100 58 89 66 85 77 C76 78 70 85 70 93 C70 99 72 104 74 104 Z"
                fill="#FFF8F4"
                opacity="0.94"
              />
            </svg>
          </>
        )}

        {activeTheme === 'excited' && (
          <>
            {/* Hành tinh nhỏ có vành đai góc trên trái */}
            <svg
              viewBox="0 0 170 170"
              className="absolute top-10 left-4 w-32 h-32 sm:w-36 sm:h-36 emotion-sway"
              fill="none"
            >
              <circle cx="82" cy="82" r="29" fill="#CFAFF9" opacity="0.9" />
              <ellipse
                cx="82"
                cy="82"
                rx="50"
                ry="13"
                transform="rotate(-20 82 82)"
                stroke="#F7B2D9"
                strokeWidth="5"
              />
              <circle cx="72" cy="70" r="6" fill="#FFFFFF" opacity="0.45" />
            </svg>

            {/* Tên lửa mini, ngôi sao & hạt sáng góc dưới phải */}
            <svg
              viewBox="0 0 170 170"
              className="absolute bottom-8 right-5 w-32 h-32 sm:w-36 sm:h-36 emotion-float"
              fill="none"
            >
              <path
                d="M126 24 L129.5 32 L137.5 35.5 L129.5 39 L126 47 L122.5 39 L114.5 35.5 L122.5 32 Z"
                fill="#FFD45C"
                className="emotion-twinkle"
              />
              <circle cx="38" cy="44" r="4.5" fill="#F29AC9" className="emotion-twinkle" />
              <g transform="rotate(-24 82 96)">
                <path
                  d="M82 54 C94 65, 96 86, 92 104 H72 C68 86, 70 65, 82 54 Z"
                  fill="#F5B2D7"
                />
                <circle cx="82" cy="78" r="7" fill="#164B82" />
                <path d="M76 104 L82 120 L88 104 Z" fill="#FFD15C" />
              </g>
            </svg>
          </>
        )}
      </div>
    </div>
  );
};
