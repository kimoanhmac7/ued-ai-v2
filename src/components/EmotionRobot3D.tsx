import React, { useId } from 'react';
import { RobotMoodState } from '../data/emotionCompanionData';

interface EmotionRobot3DProps {
  mood: RobotMoodState;
  isSpeaking?: boolean;
  isWaving?: boolean;
  size?: 'hero' | 'lg' | 'md' | 'sm';
  glowColor?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<EmotionRobot3DProps['size']>, string> = {
  hero: 'w-52 h-56 sm:w-64 sm:h-68 lg:w-72 lg:h-76',
  lg: 'w-44 h-48 sm:w-52 sm:h-56',
  md: 'w-28 h-32',
  sm: 'w-[74px] h-[80px]',
};

const HALO_COLORS: Record<RobotMoodState, string> = {
  neutral: '#8EC5FC',
  happy: '#FFD452',
  normal: '#82C0FA',
  sad: '#C5A8F5',
  stressed: '#7FD8A9',
  tired: '#F7B48B',
  excited: '#F497CD',
  encouraging: '#8EC5FC',
  received: '#7EB6EC',
  retrieving: '#6FAEEB',
  cross_checking: '#87BCEF',
  synthesizing: '#F0C24B',
  completed: '#FFD452',
  insufficient: '#B6A0EA',
  error: '#F6B86D',
  ended: '#8EC5FC',
};

export const EmotionRobot3D: React.FC<EmotionRobot3DProps> = ({
  mood,
  isSpeaking = false,
  isWaving = false,
  size = 'hero',
  glowColor,
  className = '',
}) => {
  const rawId = useId().replace(/:/g, '');
  const id = `robot3d-${rawId}`;

  const isJoyBounce =
    mood === 'happy' ||
    mood === 'excited' ||
    mood === 'encouraging' ||
    mood === 'completed';
  const isCheerArms = mood === 'happy' || mood === 'excited' || mood === 'encouraging';
  const isHeadTilt =
    mood === 'normal' ||
    mood === 'neutral' ||
    mood === 'received' ||
    mood === 'cross_checking' ||
    mood === 'insufficient';
  const shouldWave =
    isWaving ||
    mood === 'neutral' ||
    mood === 'normal' ||
    mood === 'encouraging' ||
    mood === 'ended';

  const bodyMotionClass = isJoyBounce ? 'emotion-hop' : 'emotion-float';
  const auraColor = glowColor ?? HALO_COLORS[mood] ?? '#8EC5FC';

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none pointer-events-none ${SIZE_CLASSES[size]} ${className}`}
      aria-hidden="true"
    >
      {/* Vầng sáng khuếch tán mềm phía sau giúp robot hòa mượt vào nền */}
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-45 emotion-halo-pulse"
        style={{
          background: `radial-gradient(circle, ${auraColor}88 0%, transparent 72%)`,
        }}
      />

      <svg
        viewBox="0 0 220 240"
        className="relative w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Vòng sáng mềm bên dưới robot */}
          <radialGradient id={`${id}-floorGlow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={auraColor} stopOpacity="0.65" />
            <stop offset="55%" stopColor={auraColor} stopOpacity="0.22" />
            <stop offset="100%" stopColor={auraColor} stopOpacity="0" />
          </radialGradient>

          {/* Gốm sứ trắng bóng mịn 3D */}
          <radialGradient id={`${id}-white3d`} cx="32%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#F5F9FF" />
            <stop offset="82%" stopColor="#DDEAF7" />
            <stop offset="100%" stopColor="#C1D6EC" />
          </radialGradient>

          {/* Xanh dương pastel 3D */}
          <radialGradient id={`${id}-blue3d`} cx="30%" cy="22%" r="78%">
            <stop offset="0%" stopColor="#E6F3FF" />
            <stop offset="45%" stopColor="#A9D2F8" />
            <stop offset="85%" stopColor="#72ACE6" />
            <stop offset="100%" stopColor="#538FCE" />
          </radialGradient>

          {/* Ánh phản chiếu viền trên */}
          <linearGradient id={`${id}-rimWhite`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Ăng-ten / sao / bút vàng 3D */}
          <radialGradient id={`${id}-gold3d`} cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFF5C7" />
            <stop offset="50%" stopColor="#FFD25A" />
            <stop offset="100%" stopColor="#D69417" />
          </radialGradient>

          {/* Màn hình khuôn mặt kính cong 3D */}
          <linearGradient id={`${id}-screen`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#1B4673" />
            <stop offset="45%" stopColor="#0E2744" />
            <stop offset="100%" stopColor="#08172B" />
          </linearGradient>

          <linearGradient id={`${id}-glassArc`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Ánh sáng mắt màn hình */}
          <filter id={`${id}-eyeGlow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Đạo cụ 3D đồng nhất */}
          <radialGradient id={`${id}-heart`} cx="32%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFE1EF" />
            <stop offset="55%" stopColor="#F596BE" />
            <stop offset="100%" stopColor="#D36192" />
          </radialGradient>
          <linearGradient id={`${id}-pot`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8C4A4" />
            <stop offset="100%" stopColor="#D48056" />
          </linearGradient>
          <radialGradient id={`${id}-leaf`} cx="30%" cy="25%" r="74%">
            <stop offset="0%" stopColor="#C7F7DA" />
            <stop offset="60%" stopColor="#62C88F" />
            <stop offset="100%" stopColor="#35925F" />
          </radialGradient>
          <radialGradient id={`${id}-teaCup`} cx="30%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFF9F3" />
            <stop offset="60%" stopColor="#FDDAC1" />
            <stop offset="100%" stopColor="#E19E76" />
          </radialGradient>
          <linearGradient id={`${id}-bookCover`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7EB6EC" />
            <stop offset="100%" stopColor="#3C79BD" />
          </linearGradient>
          <linearGradient id={`${id}-notebookCover`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE08A" />
            <stop offset="100%" stopColor="#DCA226" />
          </linearGradient>

          {/* Bóng mềm tổng thể */}
          <filter id={`${id}-softDrop`} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#102B46" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Vòng sáng mềm + bóng đổ bên dưới robot */}
        <ellipse
          cx="110"
          cy="222"
          rx="64"
          ry="15"
          fill={`url(#${id}-floorGlow)`}
          className="emotion-halo-pulse"
        />
        <ellipse
          cx="110"
          cy="222"
          rx="42"
          ry="8"
          fill="#102B46"
          className="emotion-shadow-pulse"
        />

        {/* Biểu tượng nhỏ bay xung quanh theo trạng thái thực tế */}
        {mood === 'retrieving' && (
          <g className="emotion-prop-float">
            {/* Tài liệu nhỏ bên trái */}
            <g transform="translate(14, 72) rotate(-10)">
              <rect x="0" y="0" width="24" height="30" rx="5" fill="#FFFFFF" stroke="#8EC2F2" strokeWidth="1.8" />
              <line x1="5" y1="9" x2="19" y2="9" stroke="#7EB6EC" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="5" y1="15" x2="16" y2="15" stroke="#B6D7F7" strokeWidth="2" strokeLinecap="round" />
              <line x1="5" y1="21" x2="18" y2="21" stroke="#B6D7F7" strokeWidth="2" strokeLinecap="round" />
            </g>
            {/* Tài liệu nhỏ bên phải */}
            <g transform="translate(182, 56) rotate(12)">
              <rect x="0" y="0" width="22" height="28" rx="5" fill="#FFFFFF" stroke="#8EC2F2" strokeWidth="1.8" />
              <line x1="5" y1="8" x2="17" y2="8" stroke="#F0C24B" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="5" y1="14" x2="15" y2="14" stroke="#B6D7F7" strokeWidth="2" strokeLinecap="round" />
              <line x1="5" y1="20" x2="16" y2="20" stroke="#B6D7F7" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        )}

        {mood === 'cross_checking' && (
          <g className="emotion-prop-float">
            {/* Hai thẻ tài liệu nhỏ để kính lúp đối chiếu */}
            <g transform="translate(14, 82) rotate(-8)">
              <rect x="0" y="0" width="24" height="30" rx="5" fill="#FFFFFF" stroke="#8EC2F2" strokeWidth="1.8" />
              <line x1="5" y1="9" x2="19" y2="9" stroke="#164B82" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="5" y1="15" x2="17" y2="15" stroke="#B6D7F7" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="translate(180, 90) rotate(10)">
              <rect x="0" y="0" width="24" height="30" rx="5" fill="#FFFFFF" stroke="#F0C24B" strokeWidth="1.8" />
              <line x1="5" y1="9" x2="19" y2="9" stroke="#D9A62E" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="5" y1="15" x2="17" y2="15" stroke="#F6DFA0" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        )}

        {mood === 'synthesizing' && (
          <g className="emotion-prop-float">
            {/* Biểu tượng kiến thức nhỏ (bóng đèn & tia sáng) */}
            <g transform="translate(18, 62)">
              <circle cx="14" cy="14" r="12" fill="#FFF4CC" stroke="#F0C24B" strokeWidth="1.6" />
              <circle cx="14" cy="12" r="5" fill="#FFD25A" />
              <rect x="11.5" y="17" width="5" height="3.5" rx="1.5" fill="#D9A62E" />
            </g>
            <path
              d="M192 54 L195 61 L202 64 L195 67 L192 74 L189 67 L182 64 L189 61 Z"
              fill="#FFD25A"
              className="emotion-twinkle"
            />
          </g>
        )}

        {mood === 'completed' && (
          <g>
            {/* Ngôi sao lấp lánh vui mừng */}
            <path
              d="M28 54 L31.5 62 L39.5 65.5 L31.5 69 L28 77 L24.5 69 L16.5 65.5 L24.5 62 Z"
              fill="#FFD452"
              className="emotion-twinkle"
            />
            <path
              d="M192 44 L195 51 L202 54 L195 57 L192 64 L189 57 L182 54 L189 51 Z"
              fill="#FFD452"
              className="emotion-twinkle"
              style={{ animationDelay: '0.6s' }}
            />
            <circle cx="42" cy="106" r="4" fill="#90E0FF" className="emotion-twinkle" />
          </g>
        )}

        {mood === 'insufficient' && (
          <g className="emotion-prop-float" transform="translate(174, 34)">
            <circle cx="16" cy="16" r="14" fill="#EFE8FC" stroke="#B89CEB" strokeWidth="1.8" />
            <text
              x="16"
              y="22"
              textAnchor="middle"
              fill="#6C4BB6"
              fontSize="17"
              fontWeight="800"
            >
              ?
            </text>
          </g>
        )}

        {mood === 'error' && (
          <g className="emotion-prop-float" transform="translate(174, 34)">
            <path
              d="M16 3 L29 27 C29.8 28.4 28.8 30 27.2 30 H4.8 C3.2 30 2.2 28.4 3 27 L16 3 Z"
              fill="#FFE4B5"
              stroke="#E69A28"
              strokeWidth="2"
            />
            <rect x="14.5" y="11" width="3" height="9" rx="1.5" fill="#B56500" />
            <circle cx="16" cy="24.5" r="1.8" fill="#B56500" />
          </g>
        )}

        {/* Cơ thể robot lơ lửng */}
        <g className={bodyMotionClass} filter={`url(#${id}-softDrop)`}>
          {/* Tay trái */}
          <g className={isCheerArms ? 'emotion-arm-cheer-left' : ''}>
            <circle cx="62" cy="134" r="9.5" fill={`url(#${id}-blue3d)`} />
            {mood === 'sad' ? (
              <path
                d="M62 135 C47 142, 53 164, 80 164"
                stroke={`url(#${id}-blue3d)`}
                strokeWidth="17"
                strokeLinecap="round"
              />
            ) : mood === 'stressed' ||
              mood === 'tired' ||
              mood === 'retrieving' ||
              mood === 'synthesizing' ||
              mood === 'insufficient' ? (
              <path
                d="M62 135 C47 146, 51 162, 72 164"
                stroke={`url(#${id}-blue3d)`}
                strokeWidth="16"
                strokeLinecap="round"
              />
            ) : isCheerArms ? (
              <g>
                <path
                  d="M61 135 C38 122, 33 95, 40 78"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="40" cy="76" r="10.5" fill={`url(#${id}-white3d)`} />
                <circle cx="37.5" cy="73" r="3.5" fill="#FFFFFF" opacity="0.8" />
              </g>
            ) : (
              <g>
                <path
                  d="M61 135 C42 144, 40 162, 47 171"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="47" cy="173" r="10" fill={`url(#${id}-white3d)`} />
                <circle cx="44.5" cy="170" r="3" fill="#FFFFFF" opacity="0.75" />
              </g>
            )}
          </g>

          {/* Tay phải (vẫy tay / giơ ngón cái / cầm kính lúp / viết bút / nghe chăm chú) */}
          <g
            className={
              isCheerArms
                ? 'emotion-arm-cheer-right'
                : shouldWave
                  ? 'emotion-arm-wave'
                  : mood === 'synthesizing'
                    ? 'emotion-hand-write'
                    : ''
            }
          >
            <circle cx="158" cy="134" r="9.5" fill={`url(#${id}-blue3d)`} />
            {mood === 'sad' ? (
              <path
                d="M158 135 C173 142, 167 164, 140 164"
                stroke={`url(#${id}-blue3d)`}
                strokeWidth="17"
                strokeLinecap="round"
              />
            ) : mood === 'stressed' ||
              mood === 'tired' ||
              mood === 'retrieving' ||
              mood === 'insufficient' ? (
              <path
                d="M158 135 C173 146, 169 162, 148 164"
                stroke={`url(#${id}-blue3d)`}
                strokeWidth="16"
                strokeLinecap="round"
              />
            ) : mood === 'completed' ? (
              /* Giơ ngón tay cái 3D vui mừng */
              <g>
                <path
                  d="M159 135 C176 130, 182 114, 178 102"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <rect x="169" y="88" width="18" height="17" rx="8" fill={`url(#${id}-white3d)`} />
                {/* Ngón tay cái hướng lên */}
                <rect x="174" y="74" width="8" height="16" rx="4" fill={`url(#${id}-white3d)`} />
              </g>
            ) : mood === 'cross_checking' ? (
              /* Tay cầm kính lúp 3D */
              <g>
                <path
                  d="M159 135 C176 130, 184 114, 178 100"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <circle cx="177" cy="99" r="9" fill={`url(#${id}-white3d)`} />
                {/* Cán và vòng kính lúp 3D */}
                <g transform="translate(154, 52) rotate(-18 20 35)">
                  <rect x="18" y="34" width="6.5" height="22" rx="3.2" fill="#D9A62E" />
                  <circle cx="21" cy="20" r="15" fill="#D8F0FF" fillOpacity="0.65" stroke="#5A95D1" strokeWidth="4.5" />
                  <path
                    d="M13 13 A9 9 0 0 1 25 11"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="emotion-lens-gleam"
                  />
                </g>
              </g>
            ) : mood === 'synthesizing' ? (
              /* Tay cầm bút viết vào sổ */
              <g>
                <path
                  d="M159 136 C171 146, 162 162, 138 164"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <circle cx="137" cy="164" r="8.5" fill={`url(#${id}-white3d)`} />
                {/* Bút 3D */}
                <g transform="translate(120, 136) rotate(28)">
                  <rect x="0" y="0" width="7" height="28" rx="3.5" fill={`url(#${id}-gold3d)`} />
                  <path d="M0 26 L3.5 34 L7 26 Z" fill="#164B82" />
                </g>
              </g>
            ) : mood === 'received' ? (
              /* Tư thế lắng nghe chăm chú */
              <g>
                <path
                  d="M159 134 C174 124, 178 106, 173 94"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <circle cx="173" cy="92" r="9.5" fill={`url(#${id}-white3d)`} />
              </g>
            ) : isCheerArms || shouldWave ? (
              <g>
                <path
                  d="M159 135 C182 122, 187 95, 180 78"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="180" cy="76" r="10.5" fill={`url(#${id}-white3d)`} />
                <circle cx="177.5" cy="73" r="3.5" fill="#FFFFFF" opacity="0.8" />
              </g>
            ) : (
              <g>
                <path
                  d="M159 135 C178 144, 180 162, 173 171"
                  stroke={`url(#${id}-blue3d)`}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="173" cy="173" r="10" fill={`url(#${id}-white3d)`} />
                <circle cx="170.5" cy="170" r="3" fill="#FFFFFF" opacity="0.75" />
              </g>
            )}
          </g>

          {/* Chân đệm 3D mềm */}
          <ellipse cx="90" cy="197" rx="14.5" ry="9" fill={`url(#${id}-blue3d)`} />
          <ellipse cx="130" cy="197" rx="14.5" ry="9" fill={`url(#${id}-blue3d)`} />
          <ellipse cx="87" cy="194" rx="5" ry="2.2" fill="#FFFFFF" opacity="0.55" />
          <ellipse cx="127" cy="194" rx="5" ry="2.2" fill="#FFFFFF" opacity="0.55" />

          {/* Thân tròn trịa 3D */}
          <rect
            x="63"
            y="116"
            width="94"
            height="84"
            rx="42"
            fill={`url(#${id}-white3d)`}
          />
          <ellipse
            cx="88"
            cy="140"
            rx="16"
            ry="22"
            transform="rotate(-14 88 140)"
            fill="#FFFFFF"
            opacity="0.55"
          />

          {/* Cổ xanh pastel */}
          <ellipse cx="110" cy="123" rx="36" ry="9" fill={`url(#${id}-blue3d)`} />
          <ellipse cx="110" cy="119" rx="30" ry="5" fill="#102B46" opacity="0.14" />

          {/* Huy hiệu ngực UED luôn hiện rõ */}
          <rect
            x="83"
            y="133"
            width="54"
            height="24"
            rx="12"
            fill={`url(#${id}-blue3d)`}
          />
          <rect
            x="85.5"
            y="135.5"
            width="49"
            height="19"
            rx="9.5"
            fill="#F6FAFF"
          />
          <text
            x="110"
            y="149"
            textAnchor="middle"
            fill="#164B82"
            fontSize="12.5"
            fontWeight="800"
            letterSpacing="1.3"
          >
            UED
          </text>

          {/* ĐẠO CỤ CẦM TAY 3D */}
          {mood === 'sad' && (
            <g transform="translate(0, 6)">
              <path
                d="M110 189 C110 189 81 171 81 154 C81 145 89 139 97 139 C103 139 107.5 143 110 147 C112.5 143 117 139 123 139 C131 139 139 145 139 154 C139 171 110 189 110 189 Z"
                fill={`url(#${id}-heart)`}
              />
              <ellipse
                cx="95"
                cy="150"
                rx="5"
                ry="2.8"
                transform="rotate(-25 95 150)"
                fill="#FFFFFF"
                opacity="0.65"
              />
            </g>
          )}

          {mood === 'stressed' && (
            <g transform="translate(0, 4)">
              <path d="M110 169 L110 151" stroke="#369663" strokeWidth="3.8" strokeLinecap="round" />
              <path
                d="M110 156 C99 144, 88 147, 90 157 C92 164, 104 162, 110 156 Z"
                fill={`url(#${id}-leaf)`}
              />
              <path
                d="M110 153 C121 141, 132 144, 130 154 C128 161, 116 159, 110 153 Z"
                fill={`url(#${id}-leaf)`}
              />
              <path
                d="M93 168 H127 L122 192 C121.5 194.5, 119 196, 116 196 H104 C101 196, 98.5 194.5, 98 192 Z"
                fill={`url(#${id}-pot)`}
              />
              <rect x="89.5" y="164" width="41" height="7.5" rx="3.75" fill="#F6C19F" />
            </g>
          )}

          {mood === 'tired' && (
            <g transform="translate(0, 4)">
              <path
                d="M102 156 C99 150, 105 146, 102 140"
                stroke="#F4A87F"
                strokeWidth="2.6"
                strokeLinecap="round"
                className="emotion-steam"
              />
              <path
                d="M116 155 C113 149, 119 145, 116 139"
                stroke="#F4A87F"
                strokeWidth="2.6"
                strokeLinecap="round"
                className="emotion-steam"
                style={{ animationDelay: '0.9s' }}
              />
              <path
                d="M128 169 C137 169, 137 184, 127 184"
                stroke="#E19E76"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M91 164 H129 L126 186 C125 191.5, 119 195, 110 195 C101 195, 95 191.5, 94 186 Z"
                fill={`url(#${id}-teaCup)`}
              />
              <ellipse cx="110" cy="164" rx="19" ry="4.5" fill="#D58652" />
              <ellipse cx="101" cy="176" rx="3.5" ry="7" fill="#FFFFFF" opacity="0.45" />
            </g>
          )}

          {(mood === 'retrieving' || mood === 'insufficient') && (
            /* Sách 3D mở ra với hiệu ứng lật trang (khi retrieving) */
            <g transform="translate(74, 158)">
              <rect x="0" y="4" width="72" height="32" rx="6" fill={`url(#${id}-bookCover)`} />
              <rect x="4" y="2" width="31" height="30" rx="4" fill="#FFFFFF" />
              <rect x="37" y="2" width="31" height="30" rx="4" fill="#F4F9FF" />
              <line x1="36" y1="2" x2="36" y2="33" stroke="#538FCE" strokeWidth="2.4" />
              {/* Dòng chữ minh họa trên trang sách */}
              <line x1="9" y1="10" x2="29" y2="10" stroke="#A6CDF5" strokeWidth="2" strokeLinecap="round" />
              <line x1="9" y1="16" x2="26" y2="16" stroke="#CBE3FA" strokeWidth="2" strokeLinecap="round" />
              <line x1="42" y1="10" x2="62" y2="10" stroke="#A6CDF5" strokeWidth="2" strokeLinecap="round" />
              <line x1="42" y1="16" x2="58" y2="16" stroke="#CBE3FA" strokeWidth="2" strokeLinecap="round" />
              {/* Trang lật động khi đang đọc tài liệu */}
              {mood === 'retrieving' && (
                <rect
                  x="36"
                  y="2"
                  width="30"
                  height="29"
                  rx="3"
                  fill="#FFFFFF"
                  stroke="#D9EBFC"
                  strokeWidth="1"
                  className="emotion-page-flip"
                />
              )}
            </g>
          )}

          {mood === 'synthesizing' && (
            /* Sổ ghi chép 3D trên tay trái */
            <g transform="translate(74, 156)">
              <rect x="0" y="0" width="54" height="36" rx="6" fill={`url(#${id}-notebookCover)`} />
              <rect x="6" y="4" width="43" height="28" rx="3" fill="#FFFDF7" />
              <line x1="12" y1="12" x2="40" y2="12" stroke="#7EB6EC" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="18" x2="36" y2="18" stroke="#F0C24B" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="24" x2="32" y2="24" stroke="#B6D7F7" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Đầu robot (nghiêng đầu nhẹ nhàng ở trạng thái phù hợp) */}
          <g className={isHeadTilt ? 'emotion-head-tilt' : ''}>
            {/* Ăng-ten */}
            <rect x="106.5" y="19" width="7" height="17" rx="3.5" fill={`url(#${id}-blue3d)`} />
            <circle cx="110" cy="15.5" r="8.5" fill={`url(#${id}-gold3d)`} />
            <circle cx="107" cy="12.5" r="2.6" fill="#FFFFFF" opacity="0.88" />

            {/* Tai tròn 3D */}
            <rect x="37" y="63" width="15" height="34" rx="7.5" fill={`url(#${id}-blue3d)`} />
            <rect x="40" y="67" width="4" height="14" rx="2" fill="#FFFFFF" opacity="0.55" />
            <rect x="168" y="63" width="15" height="34" rx="7.5" fill={`url(#${id}-blue3d)`} />
            <rect x="171" y="67" width="4" height="14" rx="2" fill="#FFFFFF" opacity="0.55" />

            {/* Vỏ đầu tròn trịa trắng ngọc */}
            <rect
              x="44"
              y="32"
              width="132"
              height="94"
              rx="45"
              fill={`url(#${id}-white3d)`}
            />
            <ellipse cx="94" cy="42" rx="28" ry="6" fill={`url(#${id}-rimWhite)`} />

            {/* Khung viền & màn hình điện tử */}
            <rect x="54" y="44" width="112" height="70" rx="30" fill="#B9D7F5" opacity="0.45" />
            <rect x="56" y="46" width="108" height="66" rx="28" fill={`url(#${id}-screen)`} />
            <path
              d="M72 50 H148 C156 50 160 55 160 62 V68 C132 60 88 60 60 68 V62 C60 55 64 50 72 50 Z"
              fill={`url(#${id}-glassArc)`}
            />

            {/* Má hồng */}
            <ellipse cx="72" cy="90" rx="7.5" ry="4" fill="#FF98BA" opacity="0.58" />
            <ellipse cx="148" cy="90" rx="7.5" ry="4" fill="#FF98BA" opacity="0.58" />

            {/* Đôi mắt điện tử phát sáng sinh động */}
            <g filter={`url(#${id}-eyeGlow)`}>
              {(mood === 'happy' || mood === 'completed') && (
                <g>
                  <path
                    d="M74 78 Q84 66 94 78"
                    stroke="#98E6FF"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M126 78 Q136 66 146 78"
                    stroke="#98E6FF"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {(mood === 'excited' || mood === 'received') && (
                <g className="emotion-eye-blink">
                  <circle cx="84" cy="76" r="10" fill="#98E6FF" />
                  <circle cx="136" cy="76" r="10" fill="#98E6FF" />
                  <circle cx="80.5" cy="72" r="3.4" fill="#FFFFFF" />
                  <circle cx="132.5" cy="72" r="3.4" fill="#FFFFFF" />
                  <circle cx="87.5" cy="79.5" r="1.6" fill="#FFFFFF" />
                  <circle cx="139.5" cy="79.5" r="1.6" fill="#FFFFFF" />
                </g>
              )}

              {mood === 'retrieving' && (
                /* Mắt chuyển động qua lại như đang đọc tài liệu */
                <g className="emotion-eye-scan">
                  <circle cx="84" cy="76" r="7.5" fill="#98E6FF" />
                  <circle cx="136" cy="76" r="7.5" fill="#98E6FF" />
                  <circle cx="82" cy="73.5" r="2.6" fill="#FFFFFF" />
                  <circle cx="134" cy="73.5" r="2.6" fill="#FFFFFF" />
                </g>
              )}

              {(mood === 'neutral' ||
                mood === 'normal' ||
                mood === 'encouraging' ||
                mood === 'ended' ||
                mood === 'cross_checking' ||
                mood === 'synthesizing') && (
                <g className="emotion-eye-blink">
                  <rect x="76" y="65" width="15" height="20" rx="7.5" fill="#98E6FF" />
                  <rect x="129" y="65" width="15" height="20" rx="7.5" fill="#98E6FF" />
                  <circle cx="80.5" cy="70" r="3" fill="#FFFFFF" />
                  <circle cx="133.5" cy="70" r="3" fill="#FFFFFF" />
                  <circle cx="85" cy="78" r="1.4" fill="#FFFFFF" opacity="0.7" />
                  <circle cx="138" cy="78" r="1.4" fill="#FFFFFF" opacity="0.7" />
                </g>
              )}

              {(mood === 'sad' || mood === 'insufficient') && (
                <g>
                  <path
                    d="M73 65 L92 69"
                    stroke="#BEE2FF"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M147 65 L128 69"
                    stroke="#BEE2FF"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <g className="emotion-eye-blink">
                    <circle cx="84" cy="78" r="8" fill="#98E6FF" />
                    <circle cx="136" cy="78" r="8" fill="#98E6FF" />
                    <circle cx="81.5" cy="74.5" r="2.8" fill="#FFFFFF" />
                    <circle cx="133.5" cy="74.5" r="2.8" fill="#FFFFFF" />
                  </g>
                </g>
              )}

              {mood === 'stressed' && (
                <g>
                  <path
                    d="M74 64 Q84 61 93 65"
                    stroke="#BEE2FF"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M127 65 Q136 61 146 64"
                    stroke="#BEE2FF"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <g className="emotion-eye-blink">
                    <ellipse cx="84" cy="77" rx="7.5" ry="8.8" fill="#98E6FF" />
                    <ellipse cx="136" cy="77" rx="7.5" ry="8.8" fill="#98E6FF" />
                    <circle cx="81.5" cy="73.5" r="2.6" fill="#FFFFFF" />
                    <circle cx="133.5" cy="73.5" r="2.6" fill="#FFFFFF" />
                  </g>
                </g>
              )}

              {mood === 'tired' && (
                <g>
                  <path
                    d="M74 76 Q84 82 94 76"
                    stroke="#98E6FF"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M126 76 Q136 82 146 76"
                    stroke="#98E6FF"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {mood === 'error' && (
                <g>
                  {/* Biểu cảm bất ngờ */}
                  <circle cx="84" cy="75" r="9.5" fill="#FFD584" />
                  <circle cx="136" cy="75" r="9.5" fill="#FFD584" />
                  <circle cx="84" cy="75" r="4" fill="#0E2744" />
                  <circle cx="136" cy="75" r="4" fill="#0E2744" />
                </g>
              )}

              {/* Miệng biểu cảm đồng bộ */}
              {isSpeaking ? (
                <ellipse
                  cx="110"
                  cy="95"
                  rx="9"
                  ry="5.5"
                  fill="#98E6FF"
                  className="emotion-mouth-speak"
                />
              ) : mood === 'happy' ||
                mood === 'excited' ||
                mood === 'encouraging' ||
                mood === 'completed' ||
                mood === 'ended' ? (
                <path
                  d="M97 91 Q110 103 123 91"
                  stroke="#98E6FF"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              ) : mood === 'sad' || mood === 'insufficient' ? (
                <path
                  d="M102 96 Q110 91 118 96"
                  stroke="#98E6FF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              ) : mood === 'error' ? (
                <ellipse cx="110" cy="95" rx="5.5" ry="6.5" fill="#FFD584" />
              ) : (
                <path
                  d="M100 92 Q110 99 120 92"
                  stroke="#98E6FF"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Kính mắt 3D khi truy xuất tài liệu */}
            {mood === 'retrieving' && (
              <g>
                <circle
                  cx="84"
                  cy="76"
                  r="14.5"
                  fill="#DDF2FF"
                  fillOpacity="0.16"
                  stroke="#FFD25A"
                  strokeWidth="3.5"
                />
                <circle
                  cx="136"
                  cy="76"
                  r="14.5"
                  fill="#DDF2FF"
                  fillOpacity="0.16"
                  stroke="#FFD25A"
                  strokeWidth="3.5"
                />
                <path d="M98.5 76 Q110 73 121.5 76" stroke="#FFD25A" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="60" y1="74" x2="69.5" y2="75" stroke="#FFD25A" strokeWidth="3" strokeLinecap="round" />
                <line x1="150.5" y1="75" x2="160" y2="74" stroke="#FFD25A" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>
      </svg>
    </div>
  );
};
