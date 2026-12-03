import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  PauseCircle,
  PlayCircle,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AI_EMOTION_IDENTITY,
  EMOTION_ORDER,
  EMOTION_THEMES,
  EmotionId,
  RobotMoodState,
} from '../data/emotionCompanionData';
import {
  hasVietnameseVoiceAvailable,
  isSpeechSynthesisSupported,
  speakVietnameseText,
  stopVietnameseSpeech,
} from '../utils/vietnameseSpeech';
import { EmotionCardIllustration } from './EmotionCardIllustrations';
import { EmotionDecorations } from './EmotionDecorations';
import { EmotionRobot3D } from './EmotionRobot3D';

interface EmotionWelcomeStageProps {
  initialEmotion: EmotionId | null;
  voiceEnabled: boolean;
  reduceMotion: boolean;
  onToggleVoice: (enabled: boolean) => void;
  onToggleReduceMotion: (reduced: boolean) => void;
  onContinue: (emotion: EmotionId | null) => void;
  onSkip: () => void;
  onBackHome: () => void;
}

const CLAY_SURFACE_MAP: Record<
  EmotionId,
  { surface: string; innerGlow: string; subtleTilt: string }
> = {
  happy: {
    surface: 'linear-gradient(145deg, #FFFDF2 0%, #FFF2BF 100%)',
    innerGlow: 'rgba(255, 214, 92, 0.45)',
    subtleTilt: 'hover:-rotate-1',
  },
  normal: {
    surface: 'linear-gradient(145deg, #F8FCFF 0%, #DCEEFF 100%)',
    innerGlow: 'rgba(130, 192, 250, 0.4)',
    subtleTilt: 'hover:rotate-1',
  },
  sad: {
    surface: 'linear-gradient(145deg, #FBF9FF 0%, #EAE0FB 100%)',
    innerGlow: 'rgba(179, 157, 219, 0.42)',
    subtleTilt: 'hover:-rotate-1',
  },
  stressed: {
    surface: 'linear-gradient(145deg, #F7FDF9 0%, #D6F3E3 100%)',
    innerGlow: 'rgba(116, 198, 157, 0.4)',
    subtleTilt: 'hover:rotate-1',
  },
  tired: {
    surface: 'linear-gradient(145deg, #FFFBF8 0%, #FFE2CE 100%)',
    innerGlow: 'rgba(242, 169, 126, 0.42)',
    subtleTilt: 'hover:-rotate-1',
  },
  excited: {
    surface: 'linear-gradient(145deg, #FFF9FD 0%, #FADCF0 100%)',
    innerGlow: 'rgba(230, 138, 195, 0.45)',
    subtleTilt: 'hover:rotate-1',
  },
};

export const EmotionWelcomeStage: React.FC<EmotionWelcomeStageProps> = ({
  initialEmotion,
  voiceEnabled,
  reduceMotion,
  onToggleVoice,
  onToggleReduceMotion,
  onContinue,
  onSkip,
  onBackHome,
}) => {
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionId | null>(initialEmotion);
  const [stageStep, setStageStep] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 5;
    }
    return 1;
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);

  const currentTheme = selectedEmotion ? EMOTION_THEMES[selectedEmotion] : null;
  const fullMessage = currentTheme
    ? currentTheme.message
    : AI_EMOTION_IDENTITY.welcomeGreeting;

  // Hiệu ứng chữ xuất hiện tự nhiên khi robot trò chuyện
  const [visibleWordCount, setVisibleWordCount] = useState<number>(() =>
    fullMessage.split(' ').length
  );

  useEffect(() => {
    if (stageStep >= 5) return;
    const t2 = window.setTimeout(() => setStageStep((s) => Math.max(s, 2)), 140);
    const t3 = window.setTimeout(() => setStageStep((s) => Math.max(s, 3)), 320);
    const t4 = window.setTimeout(() => setStageStep((s) => Math.max(s, 4)), 460);
    const t5 = window.setTimeout(() => setStageStep((s) => Math.max(s, 5)), 600);
    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [stageStep]);

  useEffect(() => {
    const words = fullMessage.split(' ');
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || stageStep < 4) {
      setVisibleWordCount(words.length);
      return;
    }

    setVisibleWordCount(3);
    const interval = window.setInterval(() => {
      setVisibleWordCount((prev) => {
        if (prev >= words.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, 32);

    return () => window.clearInterval(interval);
  }, [fullMessage, stageStep]);

  useEffect(() => {
    return () => {
      stopVietnameseSpeech();
    };
  }, []);

  const displayedMessage = fullMessage
    .split(' ')
    .slice(0, visibleWordCount)
    .join(' ');

  const robotMood: RobotMoodState = isTransitioning
    ? 'encouraging'
    : selectedEmotion ?? 'neutral';

  const speakCurrentMessage = (
    text: string,
    emotionForTone: EmotionId | null
  ) => {
    if (!isSpeechSynthesisSupported()) {
      setVoiceNote(
        'Trình duyệt hiện chưa hỗ trợ đọc giọng nói. Lời thoại vẫn hiển thị đầy đủ.'
      );
      return;
    }

    if (!hasVietnameseVoiceAvailable()) {
      setVoiceNote(
        'Thiết bị chưa cài giọng đọc tiếng Việt chuẩn, đang sử dụng bộ đọc mặc định.'
      );
    } else {
      setVoiceNote(null);
    }

    const theme = emotionForTone ? EMOTION_THEMES[emotionForTone] : null;
    speakVietnameseText(text, {
      rate: theme?.voiceRate ?? 0.98,
      pitch: theme?.voicePitch ?? 1.05,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleSelectEmotion = (emotion: EmotionId) => {
    setSelectedEmotion(emotion);
    const theme = EMOTION_THEMES[emotion];
    if (voiceEnabled) {
      speakCurrentMessage(theme.message, emotion);
    }
  };

  const handleToggleVoiceButton = () => {
    if (voiceEnabled) {
      stopVietnameseSpeech();
      setIsSpeaking(false);
      onToggleVoice(false);
      setVoiceNote(null);
    } else {
      onToggleVoice(true);
      speakCurrentMessage(fullMessage, selectedEmotion);
    }
  };

  const handleReplayAudio = () => {
    if (!voiceEnabled) {
      onToggleVoice(true);
    }
    speakCurrentMessage(fullMessage, selectedEmotion);
  };

  const handleProceed = () => {
    if (isTransitioning) return;
    stopVietnameseSpeech();
    setIsSpeaking(false);
    setIsTransitioning(true);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    window.setTimeout(
      () => {
        onContinue(selectedEmotion);
      },
      reducedMotion ? 20 : 380
    );
  };

  const handleSkipClick = () => {
    stopVietnameseSpeech();
    setIsSpeaking(false);
    onSkip();
  };

  const backgroundStyle: React.CSSProperties = currentTheme
    ? {
        backgroundImage: currentTheme.welcomeGradient,
        backgroundColor: currentTheme.welcomeBg,
      }
    : {
        backgroundImage:
          'radial-gradient(circle at 14% 20%, rgba(140, 202, 255, 0.45), transparent 48%), radial-gradient(circle at 86% 80%, rgba(255, 224, 150, 0.34), transparent 48%), linear-gradient(135deg, #EDF5FE 0%, #F7FAFF 52%, #E4F1FD 100%)',
        backgroundColor: '#EDF5FE',
      };

  return (
    <div
      className="relative flex-1 min-h-0 flex flex-col overflow-y-auto emotion-gradient-bg transition-colors duration-500"
      style={backgroundStyle}
    >
      {/* Lớp 1 (Nền ánh sáng) & Lớp 2 (Trang trí 3D chuyển động nhẹ) */}
      <EmotionDecorations emotion={selectedEmotion} />

      {/* Chuyển cảnh ánh sáng mềm mại */}
      {isTransitioning && (
        <div
          className="absolute inset-0 z-30 bg-white/80 backdrop-blur-[3px] transition-opacity duration-300 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* LỚP 3 — TIỀN CẢNH: Thanh điều khiển tinh gọn */}
      <div className="relative z-10 px-4 sm:px-6 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 hover:bg-white text-[#102B46] border border-white shadow-[0_4px_12px_rgba(16,43,70,0.06)] text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
            <span className="hidden sm:inline">Trang chủ</span>
          </button>

          <div className="min-w-0">
            <p className="text-xs sm:text-[13.5px] font-extrabold tracking-tight text-[#102B46] truncate">
              {AI_EMOTION_IDENTITY.name}
            </p>
            <p className="text-[11px] text-[#102B46]/70 truncate">
              {AI_EMOTION_IDENTITY.slogan}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleReduceMotion(!reduceMotion)}
            aria-pressed={reduceMotion}
            title={reduceMotion ? 'Bật lại chuyển động' : 'Giảm hiệu ứng chuyển động'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-sm ${
              reduceMotion
                ? 'bg-[#102B46] text-white border-[#102B46]'
                : 'bg-white/85 hover:bg-white text-[#102B46] border-white shadow-[0_4px_12px_rgba(16,43,70,0.06)]'
            }`}
          >
            {reduceMotion ? (
              <PlayCircle className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
            ) : (
              <PauseCircle className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {reduceMotion ? 'Đang giảm chuyển động' : 'Giảm chuyển động'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleToggleVoiceButton}
            aria-pressed={voiceEnabled}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-sm ${
              voiceEnabled
                ? 'bg-[#164B82] text-white border-[#164B82] shadow-[0_8px_16px_-6px_rgba(22,75,130,0.45)]'
                : 'bg-white/85 hover:bg-white text-[#102B46] border-white shadow-[0_4px_12px_rgba(16,43,70,0.06)]'
            }`}
          >
            {voiceEnabled ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
            )}
            <span>{voiceEnabled ? 'Đang bật giọng' : 'Bật giọng nói'}</span>
          </button>

          <button
            type="button"
            onClick={handleSkipClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/85 hover:bg-white text-[#102B46] border border-white shadow-[0_4px_12px_rgba(16,43,70,0.06)] text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-sm"
          >
            <span>Bỏ qua</span>
            <SkipForward className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Khu vực trung tâm: Robot kích thước lớn + Bong bóng Glassmorphic + 6 thẻ Claymorphic */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-4 gap-4 sm:gap-5">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-7">
          {/* Nhân vật Robot AI Cảm Xúc cỡ lớn, hòa mượt vào nền */}
          <div
            className={`shrink-0 transition-all duration-500 ${
              stageStep >= 2
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-5 scale-95'
            }`}
          >
            <EmotionRobot3D
              mood={robotMood}
              isSpeaking={isSpeaking}
              isWaving={stageStep >= 2 && !selectedEmotion}
              size="hero"
              glowColor={currentTheme?.cardBorder}
            />
          </div>

          {/* Bong bóng hội thoại kính mờ 3D bo tròn mềm mại, có đuôi hướng về robot */}
          <div
            className={`flex-1 max-w-2xl w-full transition-all duration-500 ${
              stageStep >= 3
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <div
              className="relative bg-white/86 backdrop-blur-xl border border-white rounded-[28px] px-5 py-4 sm:px-7 sm:py-5 transition-shadow duration-300"
              style={{
                boxShadow: currentTheme
                  ? `0 20px 42px -14px rgba(16, 43, 70, 0.14), 0 0 0 1px rgba(255,255,255,0.9), inset 0 2px 10px rgba(255,255,255,0.98)`
                  : '0 20px 42px -14px rgba(16, 43, 70, 0.12), inset 0 2px 10px rgba(255,255,255,0.98)',
              }}
            >
              {/* Đuôi bong bóng cong hữu cơ hướng về robot (desktop) */}
              <svg
                viewBox="0 0 24 32"
                className="hidden md:block absolute -left-[18px] top-1/2 -translate-y-1/2 w-5 h-7 drop-shadow-[-4px_2px_4px_rgba(16,43,70,0.05)]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M24 2 C15 6, 6 12, 2 16 C6 20, 15 26, 24 30 Z"
                  fill="rgba(255, 255, 255, 0.9)"
                />
              </svg>

              <div
                className={`transition-opacity duration-300 ${
                  stageStep >= 4 ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span
                    className="text-xs font-extrabold tracking-wide uppercase"
                    style={{ color: currentTheme?.accentColor ?? '#164B82' }}
                  >
                    {currentTheme
                      ? `AI Cảm Xúc · ${currentTheme.label}`
                      : 'AI Cảm Xúc · Người bạn đồng hành'}
                  </span>

                  <button
                    type="button"
                    onClick={handleReplayAudio}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F0F6FD] hover:bg-[#E1EEFC] text-[#164B82] text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isSpeaking ? 'Đang đọc...' : 'Nghe lại lời nhắn'}</span>
                  </button>
                </div>

                <p className="text-[14.5px] sm:text-[15.5px] text-[#102B46] leading-relaxed font-medium min-h-[3.2rem]">
                  {displayedMessage}
                </p>

                {voiceNote && (
                  <p className="mt-2 text-[11.5px] text-[#102B46]/65">{voiceNote}</p>
                )}

                {!selectedEmotion ? (
                  <p className="mt-3 text-base sm:text-[19px] font-extrabold text-[#164B82] text-balance tracking-tight">
                    {AI_EMOTION_IDENTITY.welcomeQuestion}
                  </p>
                ) : (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleProceed}
                      disabled={isTransitioning}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#164B82] hover:bg-[#102B46] text-white text-[13.5px] font-bold shadow-[0_12px_24px_-8px_rgba(22,75,130,0.55)] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Tiếp tục khám phá</span>
                      <ArrowRight className="w-4 h-4 text-[#D9A62E]" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#102B46]/70 font-medium">
                      Bạn có thể chọn lại tâm trạng bên dưới nếu muốn
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sáu thẻ cảm xúc Claymorphism 3D cao cấp */}
        <div
          className={`transition-all duration-500 ${
            stageStep >= 5
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-5 pointer-events-none'
          }`}
        >
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4"
            role="radiogroup"
            aria-label="Chọn tâm trạng của bạn hôm nay"
          >
            {EMOTION_ORDER.map((emotionId, index) => {
              const theme = EMOTION_THEMES[emotionId];
              const clay = CLAY_SURFACE_MAP[emotionId];
              const isSelected = selectedEmotion === emotionId;
              return (
                <button
                  key={emotionId}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectEmotion(emotionId)}
                  style={{
                    backgroundImage: clay.surface,
                    borderColor: isSelected ? theme.accentColor : 'rgba(255,255,255,0.92)',
                    boxShadow: isSelected
                      ? `${theme.cardGlow}, 0 0 0 3px ${theme.cardBorder}66, inset 0 4px 10px rgba(255,255,255,0.92), inset 0 -5px 12px ${clay.innerGlow}`
                      : `0 12px 24px -10px rgba(16, 43, 70, 0.14), inset 0 4px 10px rgba(255, 255, 255, 0.92), inset 0 -5px 12px ${clay.innerGlow}`,
                    transitionDelay: stageStep >= 5 ? `${index * 45}ms` : '0ms',
                  }}
                  className={`group relative rounded-[26px] border-2 px-3 py-4 flex flex-col items-center justify-center gap-2 text-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82] ${
                    isSelected
                      ? '-translate-y-1.5 scale-[1.03]'
                      : `hover:-translate-y-2 ${clay.subtleTilt} hover:shadow-[0_18px_30px_-10px_rgba(16,43,70,0.2)]`
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: theme.accentColor }}
                      aria-hidden="true"
                    >
                      <Check className="w-3 h-3" strokeWidth={2.8} />
                    </span>
                  )}

                  <div className="transition-transform duration-200 group-hover:scale-110">
                    <EmotionCardIllustration emotion={emotionId} />
                  </div>
                  <span className="text-[13.5px] font-extrabold text-[#102B46] tracking-tight whitespace-nowrap">
                    {theme.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
