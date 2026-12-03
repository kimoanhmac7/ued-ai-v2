import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FlaskConical,
  SlidersHorizontal,
} from 'lucide-react';
import { RESEARCH_STEPS } from '../data/uedData';
import { AiUsageLogPanel } from './AiUsageLogPanel';
import { Reveal } from './Reveal';

interface RoadmapStepTheme {
  bg: string;
  border: string;
  accent: string;
  divider: string;
  shadow: string;
  iconBg: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>;
}

const ROADMAP_THEMES: RoadmapStepTheme[] = [
  {
    bg: '#E7F1FF',
    border: '#8DBAF7',
    accent: '#1854A6',
    divider: 'rgba(24, 84, 166, 0.16)',
    shadow: '0 10px 26px -12px rgba(24, 84, 166, 0.34), 0 3px 8px -3px rgba(16, 43, 70, 0.06)',
    iconBg: 'rgba(255, 255, 255, 0.85)',
    Icon: FileCheck2,
  },
  {
    bg: '#E5F5ED',
    border: '#76CFAA',
    accent: '#12734D',
    divider: 'rgba(18, 115, 77, 0.16)',
    shadow: '0 10px 26px -12px rgba(18, 115, 77, 0.32), 0 3px 8px -3px rgba(16, 43, 70, 0.06)',
    iconBg: 'rgba(255, 255, 255, 0.85)',
    Icon: Bot,
  },
  {
    bg: '#FFF3D9',
    border: '#EBB95B',
    accent: '#A36108',
    divider: 'rgba(163, 97, 8, 0.17)',
    shadow: '0 10px 26px -12px rgba(163, 97, 8, 0.3), 0 3px 8px -3px rgba(16, 43, 70, 0.06)',
    iconBg: 'rgba(255, 255, 255, 0.88)',
    Icon: ClipboardCheck,
  },
  {
    bg: '#F1E9FC',
    border: '#BF9BF3',
    accent: '#6835B0',
    divider: 'rgba(104, 53, 176, 0.16)',
    shadow: '0 10px 26px -12px rgba(104, 53, 176, 0.32), 0 3px 8px -3px rgba(16, 43, 70, 0.06)',
    iconBg: 'rgba(255, 255, 255, 0.85)',
    Icon: FlaskConical,
  },
  {
    bg: '#FFECE4',
    border: '#F2A586',
    accent: '#BA451D',
    divider: 'rgba(186, 69, 29, 0.16)',
    shadow: '0 10px 26px -12px rgba(186, 69, 29, 0.3), 0 3px 8px -3px rgba(16, 43, 70, 0.06)',
    iconBg: 'rgba(255, 255, 255, 0.85)',
    Icon: SlidersHorizontal,
  },
  {
    bg: '#FCE8F0',
    border: '#ED98BD',
    accent: '#AF2C65',
    divider: 'rgba(175, 44, 101, 0.16)',
    shadow: '0 10px 26px -12px rgba(175, 44, 101, 0.32), 0 3px 8px -3px rgba(16, 43, 70, 0.06)',
    iconBg: 'rgba(255, 255, 255, 0.85)',
    Icon: BarChart3,
  },
];

export const ResearchProcess: React.FC = () => {
  const [isAiLogOpen, setIsAiLogOpen] = useState(false);

  const handleToggleAiLog = () => {
    setIsAiLogOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          document
            .getElementById('nhat-ky-su-dung-ai')
            ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 40);
      }
      return next;
    });
  };

  return (
    <section
      id="quy-trinh"
      className="w-full bg-white py-10 sm:py-13 lg:py-15 border-t border-[#102B46]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#164B82]">
                PHƯƠNG PHÁP LUẬN &amp; ĐÁNH GIÁ TRỢ LÝ AI
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl lg:text-[30px] font-extrabold uppercase tracking-[0.01em] text-[#102B46] leading-tight">
                QUY TRÌNH NGHIÊN CỨU
              </h2>
              <div className="mt-3 w-16 h-[3px] bg-[#D9A62E]" aria-hidden="true" />
              <p className="mt-3 text-[14px] sm:text-[15px] text-[#102B46]/78 leading-relaxed">
                Lộ trình nghiên cứu gồm 06 bước từ chuẩn hóa văn bản CTGDPT 2018 đến kiểm thử và
                đánh giá trợ lý AI qua các phiên bản thử nghiệm.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#102B46]/55 shrink-0 pb-1">
              <span>Pastel Research Roadmap</span>
              <span className="text-[#D9A62E]">·</span>
              <span>06 Bước</span>
            </div>
          </div>
        </Reveal>

        {/* Sơ đồ Pastel Research Roadmap gồm 6 bước */}
        <div className="mt-8 relative">
          {/* Đường dẫn kết nối ngang mượt mà giữa các thẻ trên màn hình lớn */}
          <div
            className="hidden lg:block absolute top-[24%] left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-[#164B82]/18 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute top-[76%] left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-[#164B82]/18 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative">
            {RESEARCH_STEPS.map((step, index) => {
              const theme = ROADMAP_THEMES[index % ROADMAP_THEMES.length];
              const StepIcon = theme.Icon;
              const isRowEnd = index === 2 || index === 5;

              return (
                <Reveal key={step.number} delayMs={index * 50} className="relative flex">
                  <article
                    className="relative w-full rounded-[16px] border-2 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
                    style={{
                      backgroundColor: theme.bg,
                      borderColor: theme.border,
                      boxShadow: theme.shadow,
                    }}
                  >
                    {/* Đường viền nhấn trên cùng */}
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: theme.accent }}
                      aria-hidden="true"
                    />

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Hàng đầu: số bước + giai đoạn + biểu tượng minh họa */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-white text-[15px] font-extrabold tabular-nums shrink-0 shadow-sm"
                              style={{ backgroundColor: theme.accent }}
                            >
                              {step.number}
                            </span>
                            <p
                              className="text-[10.5px] font-extrabold uppercase tracking-[0.11em] leading-snug"
                              style={{ color: theme.accent }}
                            >
                              {step.phase}
                            </p>
                          </div>

                          <span
                            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border"
                            style={{
                              backgroundColor: theme.iconBg,
                              borderColor: theme.border,
                              color: theme.accent,
                            }}
                            aria-hidden="true"
                          >
                            <StepIcon className="w-4 h-4" strokeWidth={2} />
                          </span>
                        </div>

                        {/* Nội dung bước */}
                        <h3 className="mt-3.5 text-[15px] sm:text-[15.5px] font-bold text-[#102B46] leading-snug">
                          {step.title}
                        </h3>

                        {step.number === '02' && (
                          <div className="mt-3">
                            <button
                              type="button"
                              onClick={handleToggleAiLog}
                              aria-expanded={isAiLogOpen}
                              aria-controls="nhat-ky-su-dung-ai"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 hover:bg-white border text-[11.5px] font-bold transition-colors cursor-pointer"
                              style={{
                                borderColor: theme.border,
                                color: theme.accent,
                              }}
                            >
                              <span>Nhật ký sử dụng AI</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                  isAiLogOpen ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Thanh chân bước nhỏ gọn */}
                      <div
                        className="mt-4 pt-2.5 border-t flex items-center justify-between gap-3"
                        style={{ borderColor: theme.divider }}
                      >
                        <span
                          className="text-[10.5px] font-bold uppercase tracking-[0.09em]"
                          style={{ color: theme.accent }}
                        >
                          Bước {step.number} / 06
                        </span>

                        {/* Thanh tiến trình 6 nấc trực quan */}
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {RESEARCH_STEPS.map((dotStep, dotIdx) => (
                            <span
                              key={dotStep.number}
                              className="h-1.5 rounded-full transition-all"
                              style={{
                                width: dotIdx === index ? '14px' : '6px',
                                backgroundColor:
                                  dotIdx <= index ? theme.accent : 'rgba(16, 43, 70, 0.16)',
                                opacity: dotIdx <= index ? (dotIdx === index ? 1 : 0.48) : 1,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* Mũi tên chỉ hướng giữa các thẻ cùng hàng trên desktop */}
                  {!isRowEnd && (
                    <div
                      className="hidden lg:flex items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-[#102B46]/15 shadow-sm text-[#164B82] pointer-events-none"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>

        {isAiLogOpen && (
          <AiUsageLogPanel onClose={() => setIsAiLogOpen(false)} />
        )}
      </div>
    </section>
  );
};

