import React, { useEffect, useState } from 'react';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  GraduationCap,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

interface ResearcherProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PORTRAIT_SRC = '/assets/aistudio/image_75743744.png';

export const ResearcherProfileModal: React.FC<ResearcherProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setIsVisible(false);
    const timer = window.setTimeout(() => {
      setShouldRender(false);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!shouldRender) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shouldRender, onClose]);

  if (!shouldRender) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="researcher-modal-title"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#102B46]/55 backdrop-blur-xs transition-opacity duration-200 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`relative w-full max-w-[680px] rounded-[22px] border-2 border-[#A7C4F8] overflow-hidden shadow-[0_26px_60px_-14px_rgba(24,84,166,0.34),0_8px_24px_-8px_rgba(104,53,176,0.2)] max-h-[92vh] flex flex-col transition-all duration-200 ease-out ${
          isVisible
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 translate-y-2'
        }`}
        style={{
          background:
            'linear-gradient(145deg, #E8F2FF 0%, #EFF2FF 48%, #F3ECFE 100%)',
        }}
      >
        {/* Thanh nhấn gradient pastel trên cùng */}
        <div
          className="h-1.5 w-full shrink-0"
          style={{
            background:
              'linear-gradient(90deg, #1854A6 0%, #6DA6F2 48%, #8D6BE8 100%)',
          }}
          aria-hidden="true"
        />

        {/* Họa tiết đường cong pastel & biểu tượng học thuật nhẹ ở góc */}
        <svg
          viewBox="0 0 680 120"
          className="pointer-events-none absolute top-0 left-0 w-full h-28 opacity-45"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,68 C160,18 320,96 500,42 C580,18 640,34 680,52 L680,0 L0,0 Z"
            fill="rgba(167, 196, 248, 0.25)"
          />
          <path
            d="M0,44 C190,94 370,12 680,68 L680,0 L0,0 Z"
            fill="rgba(191, 155, 243, 0.16)"
          />
        </svg>

        <div
          className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#A7C4F8]/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-5 right-6 flex items-center gap-2 text-[#7A5AF8]/20"
          aria-hidden="true"
        >
          <BookOpen className="w-6 h-6 -rotate-12" strokeWidth={1.6} />
          <Sparkles className="w-4 h-4" strokeWidth={1.8} />
        </div>
        <div
          className="pointer-events-none absolute top-14 right-14 text-[#1854A6]/12"
          aria-hidden="true"
        >
          <GraduationCap className="w-8 h-8 rotate-12" strokeWidth={1.5} />
        </div>

        {/* Nút đóng X */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông tin người thực hiện"
          className="absolute top-4 right-4 z-20 w-8.5 h-8.5 rounded-full bg-white/90 hover:bg-white border border-[#A7C4F8] text-[#102B46] hover:text-[#1854A6] shadow-xs flex items-center justify-center transition-all duration-150 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82]"
        >
          <X className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
        </button>

        {/* Nội dung Profile Card nhỏ gọn, cân đối */}
        <div className="relative z-10 p-5 sm:p-6 overflow-y-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5">
            {/* Cột trái: Ảnh chân dung gốc nổi bật với viền trắng + viền xanh pastel */}
            <div className="shrink-0 flex flex-col items-center justify-center">
              <div className="p-1.5 rounded-[18px] bg-white border-2 border-[#7FB2F5] shadow-[0_12px_28px_-10px_rgba(24,84,166,0.34)]">
                <div className="w-[136px] sm:w-[154px] aspect-[2/3] rounded-[12px] overflow-hidden bg-white">
                  <img
                    src={PORTRAIT_SRC}
                    alt="Chân dung sinh viên Mạc Thị Kim Oanh"
                    width={1575}
                    height={2362}
                    className="block w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Cột phải: Tiêu đề, họ tên nổi bật, thông tin học thuật & giảng viên hướng dẫn */}
            <div className="flex-1 min-w-0 flex flex-col justify-between gap-3 w-full">
              {/* Tiêu đề & Họ tên nổi bật */}
              <div className="text-center sm:text-left sm:pr-8">
                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.15em] text-[#1854A6]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#6835B0]" aria-hidden="true" />
                  <span>NGƯỜI THỰC HIỆN DỰ ÁN</span>
                  <Sparkles className="w-3 h-3 text-[#D9A62E]" aria-hidden="true" />
                </div>

                <h2
                  id="researcher-modal-title"
                  className="mt-1 text-[21px] sm:text-[23px] font-extrabold text-[#102B46] tracking-tight leading-snug"
                >
                  Mạc Thị Kim Oanh
                </h2>

                <div
                  className="mt-1.5 mx-auto sm:mx-0 w-16 h-[3px] rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #1854A6 0%, #8D6BE8 65%, #D9A62E 100%)',
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Các thẻ thông tin học thuật có biểu tượng minh họa */}
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-white/88 border border-[#BED5FA] px-3 py-2 flex items-center gap-2.5 shadow-[0_4px_12px_-6px_rgba(24,84,166,0.18)]">
                    <span className="w-7 h-7 rounded-lg bg-[#E7F1FF] text-[#1854A6] flex items-center justify-center shrink-0">
                      <BadgeCheck className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#1854A6]/80">
                        Mã sinh viên
                      </p>
                      <p className="text-[13.5px] font-bold text-[#102B46] tabular-nums truncate">
                        3220223045
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/88 border border-[#BED5FA] px-3 py-2 flex items-center gap-2.5 shadow-[0_4px_12px_-6px_rgba(24,84,166,0.18)]">
                    <span className="w-7 h-7 rounded-lg bg-[#F1E9FC] text-[#6835B0] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6835B0]/85">
                        Lớp
                      </p>
                      <p className="text-[13.5px] font-bold text-[#102B46] truncate">
                        23STC
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white/88 border border-[#BED5FA] px-3 py-2 flex items-center gap-2.5 shadow-[0_4px_12px_-6px_rgba(24,84,166,0.16)]">
                  <span className="w-7 h-7 rounded-lg bg-[#E7F1FF] text-[#1854A6] flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#1854A6]/80">
                      Khoa
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#102B46] leading-snug">
                      Giáo dục Tiểu học – Mầm non
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white/88 border border-[#BED5FA] px-3 py-2 flex items-center gap-2.5 shadow-[0_4px_12px_-6px_rgba(24,84,166,0.16)]">
                  <span className="w-7 h-7 rounded-lg bg-[#F1E9FC] text-[#6835B0] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6835B0]/85">
                      Trường
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#102B46] leading-snug">
                      Trường Đại học Sư phạm – Đại học Đà Nẵng
                    </p>
                  </div>
                </div>

                {/* Khung riêng nền vàng kem nhẹ nhàng cho Giảng viên hướng dẫn */}
                <div className="rounded-xl bg-[#FFF6DC] border-[1.5px] border-[#E8C067] px-3.5 py-2.5 flex items-center gap-3 shadow-[0_6px_16px_-10px_rgba(181,104,10,0.3)]">
                  <span className="w-8 h-8 rounded-lg bg-white border border-[#E8C067] text-[#B5680A] flex items-center justify-center shrink-0 shadow-2xs">
                    <Award className="w-4.5 h-4.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#A35C06]">
                      Giảng viên hướng dẫn
                    </p>
                    <p className="text-[14px] font-bold text-[#102B46] leading-snug">
                      TS. Võ Thị Bích Thủy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
