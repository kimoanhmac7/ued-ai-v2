import React, { useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  LogOut,
  Minimize2,
  PauseCircle,
  PlayCircle,
  SmilePlus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AI_EMOTION_IDENTITY,
  EMOTION_THEMES,
  EmotionId,
  RESEARCH_PHASE_MESSAGES,
  ResearchCompanionPhase,
  RobotMoodState,
} from '../data/emotionCompanionData';
import {
  speakVietnameseText,
  stopVietnameseSpeech,
} from '../utils/vietnameseSpeech';
import { EmotionRobot3D } from './EmotionRobot3D';

interface EmotionCornerCompanionProps {
  emotion: EmotionId | null;
  phase: ResearchCompanionPhase;
  voiceEnabled: boolean;
  reduceMotion: boolean;
  onToggleVoice: (enabled: boolean) => void;
  onToggleReduceMotion: (reduced: boolean) => void;
  onOpenMoodCheckin: () => void;
  onEndSession: () => void;
  onReturnToReady: () => void;
}

type CompanionDockState = 'expanded' | 'minimized' | 'hidden';

export const EmotionCornerCompanion: React.FC<EmotionCornerCompanionProps> = ({
  emotion,
  phase,
  voiceEnabled,
  reduceMotion,
  onToggleVoice,
  onToggleReduceMotion,
  onOpenMoodCheckin,
  onEndSession,
  onReturnToReady,
}) => {
  const [dockState, setDockState] = useState<CompanionDockState>('expanded');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const theme = emotion ? EMOTION_THEMES[emotion] : null;
  const activeText =
    phase === 'ready'
      ? AI_EMOTION_IDENTITY.researchWelcomeMessage
      : RESEARCH_PHASE_MESSAGES[phase];

  // Mở lại bong bóng một cách nhẹ nhàng khi có sự kiện truy vấn thực tế hoặc kết thúc phiên (nếu người dùng không chủ động ẩn)
  useEffect(() => {
    if (
      dockState === 'minimized' &&
      (phase === 'received' ||
        phase === 'retrieving' ||
        phase === 'cross_checking' ||
        phase === 'synthesizing' ||
        phase === 'completed' ||
        phase === 'insufficient' ||
        phase === 'error' ||
        phase === 'ended')
    ) {
      setDockState('expanded');
    }
  }, [phase, dockState]);

  // Sau khi hiển thị lời chào lúc vừa vào không gian nghiên cứu, tự thu gọn nhẹ để không làm phân tâm
  useEffect(() => {
    if (phase !== 'ready' || dockState !== 'expanded') return;
    const timer = window.setTimeout(() => {
      setDockState('minimized');
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [phase, dockState]);

  // Trạng thái hoàn thành: ăn mừng ngắn rồi quay về trạng thái chờ yên tĩnh
  useEffect(() => {
    if (phase !== 'completed') return;
    const timer = window.setTimeout(() => {
      onReturnToReady();
      setDockState((prev) => (prev === 'hidden' ? 'hidden' : 'minimized'));
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [phase, onReturnToReady]);

  useEffect(() => {
    return () => {
      stopVietnameseSpeech();
    };
  }, []);

  const robotMood: RobotMoodState =
    phase === 'ready' ? emotion ?? 'normal' : phase;

  const handleSpeakMessage = () => {
    if (!voiceEnabled) {
      onToggleVoice(true);
    }
    speakVietnameseText(activeText, {
      rate: theme?.voiceRate ?? 0.98,
      pitch: theme?.voicePitch ?? 1.04,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleToggleMute = () => {
    if (voiceEnabled) {
      stopVietnameseSpeech();
      setIsSpeaking(false);
      onToggleVoice(false);
    } else {
      onToggleVoice(true);
    }
  };

  if (dockState === 'hidden') {
    return (
      <div className="absolute bottom-[98px] sm:bottom-[104px] right-3 sm:right-5 z-20">
        <button
          type="button"
          onClick={() => setDockState('expanded')}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#102B46] border border-[#102B46]/12 shadow-[0_8px_20px_-6px_rgba(16,43,70,0.18)] text-[11.5px] font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap backdrop-blur-md"
          aria-label="Hiện nhân vật AI Cảm Xúc"
        >
          <Eye className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
          <span>Hiện AI Cảm Xúc</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="absolute bottom-[96px] sm:bottom-[104px] right-3 sm:right-5 z-20 flex flex-col items-end gap-2 max-w-[calc(100%-24px)] pointer-events-none"
      aria-live="polite"
    >
      {dockState === 'expanded' && (
        <div
          className="pointer-events-auto relative w-[276px] sm:w-[306px] bg-white/94 backdrop-blur-xl border rounded-[22px] p-3.5 shadow-[0_18px_36px_-12px_rgba(16,43,70,0.2),inset_0_2px_6px_rgba(255,255,255,0.98)] emotion-reveal"
          style={{
            borderColor: theme?.cardBorder ?? 'rgba(22, 75, 130, 0.24)',
          }}
        >
          <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-[#102B46]/8">
            <span
              className="text-[11px] font-extrabold tracking-wide uppercase truncate"
              style={{ color: theme?.accentColor ?? '#164B82' }}
            >
              AI Cảm Xúc{theme ? ` · ${theme.label}` : ''}
            </span>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleSpeakMessage}
                title="Nghe lại lời thoại"
                aria-label="Nghe lại lời thoại"
                className="p-1 rounded-lg text-[#164B82] hover:bg-[#EEF4FA] transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                title={voiceEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                aria-label={voiceEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                className="p-1 rounded-lg text-[#102B46]/65 hover:text-[#164B82] hover:bg-[#EEF4FA] transition-colors cursor-pointer"
              >
                {voiceEnabled ? (
                  <span className="text-[10px] font-bold px-0.5">ON</span>
                ) : (
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleReduceMotion(!reduceMotion)}
                title={reduceMotion ? 'Bật chuyển động' : 'Giảm hiệu ứng chuyển động'}
                aria-label={reduceMotion ? 'Bật chuyển động' : 'Giảm hiệu ứng chuyển động'}
                className={`p-1 rounded-lg transition-colors cursor-pointer ${
                  reduceMotion
                    ? 'text-[#164B82] bg-[#EEF4FA]'
                    : 'text-[#102B46]/65 hover:text-[#164B82] hover:bg-[#EEF4FA]'
                }`}
              >
                {reduceMotion ? (
                  <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <PauseCircle className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setDockState('minimized')}
                title="Thu gọn lời thoại"
                aria-label="Thu gọn lời thoại"
                className="p-1 rounded-lg text-[#102B46]/65 hover:text-[#102B46] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  stopVietnameseSpeech();
                  setIsSpeaking(false);
                  setDockState('hidden');
                }}
                title="Ẩn AI Cảm Xúc"
                aria-label="Ẩn AI Cảm Xúc"
                className="p-1 rounded-lg text-[#102B46]/65 hover:text-[#D71920] hover:bg-[#FDEEEF] transition-colors cursor-pointer"
              >
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="text-[12.5px] text-[#102B46] leading-relaxed font-medium">
            {activeText}
          </p>

          <div className="mt-2.5 pt-2 border-t border-[#102B46]/8 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onOpenMoodCheckin}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#164B82] hover:underline cursor-pointer whitespace-nowrap"
            >
              <SmilePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đổi cảm xúc</span>
            </button>

            <button
              type="button"
              onClick={onEndSession}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#102B46]/70 hover:text-[#102B46] cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kết thúc phiên</span>
            </button>
          </div>
        </div>
      )}

      {/* Nhân vật robot góc phải dưới với chuyển động tự nhiên */}
      <div className="pointer-events-auto flex items-end gap-1.5">
        {dockState === 'minimized' && (
          <button
            type="button"
            onClick={() => {
              stopVietnameseSpeech();
              setIsSpeaking(false);
              setDockState('hidden');
            }}
            title="Ẩn robot"
            aria-label="Ẩn robot AI Cảm Xúc"
            className="mb-1.5 p-1.5 rounded-full bg-white/95 hover:bg-white border border-[#102B46]/12 shadow-sm text-[#102B46]/60 hover:text-[#D71920] transition-colors cursor-pointer"
          >
            <EyeOff className="w-3 h-3" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() =>
            setDockState((prev) => (prev === 'expanded' ? 'minimized' : 'expanded'))
          }
          title={
            dockState === 'expanded'
              ? 'Thu gọn AI Cảm Xúc'
              : 'Mở trò chuyện với AI Cảm Xúc'
          }
          aria-label={
            dockState === 'expanded'
              ? 'Thu gọn AI Cảm Xúc'
              : 'Mở trò chuyện với AI Cảm Xúc'
          }
          className="rounded-full p-0.5 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82] cursor-pointer"
        >
          <EmotionRobot3D
            mood={robotMood}
            isSpeaking={isSpeaking}
            size="sm"
            glowColor={theme?.cardBorder}
          />
        </button>
      </div>
    </div>
  );
};
