import React from 'react';
import { ArrowRight, Map as MapIcon } from 'lucide-react';
import { CURRICULUM_PROGRAMS, CurriculumProgram } from '../data/uedData';
import { Reveal } from './Reveal';

interface CurriculumExploreProps {
  onOpenCurriculumMap: (subject: 'tin-hoc' | 'cong-nghe') => void;
}

interface ProgramCardTheme {
  src: string;
  alt: string;
  objectPositionClass: string;
  bg: string;
  borderClass: string;
  accent: string;
  accentText: string;
  divider: string;
  shadowClass: string;
  decorPrimary: string;
  decorSecondary: string;
  primaryBtnClass: string;
  secondaryBtnClass: string;
  captionColor: string;
}

const PROGRAM_THEMES: Record<CurriculumProgram['id'], ProgramCardTheme> = {
  'tin-hoc': {
    src: '/assets/images/chuong-trinh-tin-hoc.png',
    alt: 'Minh họa Chương trình môn Tin học cấp tiểu học',
    objectPositionClass: 'object-[55%_50%]',
    bg: '#E7F1FF',
    borderClass: 'border-[#6DA6F2] hover:border-[#2F73D1]',
    accent: '#1854A6',
    accentText: '#1854A6',
    divider: 'rgba(24, 84, 166, 0.16)',
    shadowClass:
      'shadow-[0_10px_24px_-12px_rgba(24,84,166,0.34),0_3px_8px_-3px_rgba(16,43,70,0.06)] hover:shadow-[0_18px_34px_-12px_rgba(24,84,166,0.42),0_6px_14px_-4px_rgba(16,43,70,0.08)]',
    decorPrimary: 'rgba(24, 84, 166, 0.09)',
    decorSecondary: 'rgba(217, 166, 46, 0.22)',
    primaryBtnClass:
      'bg-[#1854A6] hover:bg-[#102B46] text-white border border-[#1854A6] focus-visible:outline-[#1854A6]',
    secondaryBtnClass:
      'bg-white/85 hover:bg-white text-[#1854A6] border border-[#6DA6F2] hover:border-[#1854A6] focus-visible:outline-[#1854A6]',
    captionColor: 'rgba(16, 43, 70, 0.62)',
  },
  'cong-nghe': {
    src: '/assets/images/chuong-trinh-cong-nghe.png',
    alt: 'Minh họa Chương trình môn Công nghệ cấp tiểu học',
    objectPositionClass: 'object-center',
    bg: '#FFF3D9',
    borderClass: 'border-[#E8B14E] hover:border-[#C98417]',
    accent: '#B5680A',
    accentText: '#A35C06',
    divider: 'rgba(163, 92, 6, 0.17)',
    shadowClass:
      'shadow-[0_10px_24px_-12px_rgba(181,104,10,0.28),0_3px_8px_-3px_rgba(16,43,70,0.06)] hover:shadow-[0_18px_34px_-12px_rgba(181,104,10,0.38),0_6px_14px_-4px_rgba(16,43,70,0.08)]',
    decorPrimary: 'rgba(181, 104, 10, 0.09)',
    decorSecondary: 'rgba(24, 84, 166, 0.12)',
    primaryBtnClass:
      'bg-[#B5680A] hover:bg-[#8E4F04] text-white border border-[#B5680A] focus-visible:outline-[#B5680A]',
    secondaryBtnClass:
      'bg-white/85 hover:bg-white text-[#9A5605] border border-[#E8B14E] hover:border-[#B5680A] focus-visible:outline-[#B5680A]',
    captionColor: 'rgba(16, 43, 70, 0.62)',
  },
};

export const CurriculumExplore: React.FC<CurriculumExploreProps> = ({
  onOpenCurriculumMap,
}) => {
  return (
    <section
      id="chuong-trinh"
      className="w-full bg-[#F7F6F2] py-8 sm:py-10 border-t border-[#102B46]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-[#102B46]/15">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#164B82]">
                CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG 2018
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl lg:text-[28px] font-extrabold uppercase tracking-[0.01em] text-[#102B46] leading-tight">
                KHÁM PHÁ CHƯƠNG TRÌNH
              </h2>
            </div>
            <p className="text-[13px] text-[#102B46]/75 max-w-md leading-snug md:text-right">
              Hai môn học trọng tâm được tổ chức tra cứu, đối chiếu yêu cầu cần đạt và phân tích
              phát triển năng lực theo lộ trình lớp 3, lớp 4 và lớp 5.
            </p>
          </div>
        </Reveal>

        {/* Hai khu vực môn học đặt cạnh nhau (2 cột trên máy tính & tablet, 1 cột trên điện thoại) */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {CURRICULUM_PROGRAMS.map((program, idx) => {
            const theme = PROGRAM_THEMES[program.id];
            return (
              <Reveal key={program.id} delayMs={idx * 80} className="flex h-full">
                <article
                  className={`relative w-full h-full rounded-[16px] border-2 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${theme.borderClass} ${theme.shadowClass}`}
                  style={{ backgroundColor: theme.bg }}
                >
                  {/* Đường viền nhấn trên cùng đồng bộ Pastel Roadmap */}
                  <div
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: theme.accent }}
                    aria-hidden="true"
                  />

                  {/* Họa tiết trang trí nhẹ ở góc dưới phải khung */}
                  <div
                    className="pointer-events-none absolute -bottom-8 -right-8 w-32 h-32 rounded-full"
                    style={{ backgroundColor: theme.decorPrimary }}
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute bottom-12 right-4 flex items-center gap-1.5 opacity-80"
                    aria-hidden="true"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.decorSecondary }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: theme.decorPrimary }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: theme.decorPrimary }}
                    />
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col">
                    {/* Khung hình minh họa — giữ nguyên 100% hai tệp ảnh hiện có, không cắt mất khuôn mặt */}
                    <figure className="shrink-0">
                      <div
                        className="w-full aspect-[4.2/1] overflow-hidden border-b"
                        style={{ borderColor: theme.divider }}
                      >
                        <img
                          src={theme.src}
                          alt={theme.alt}
                          width={2172}
                          height={357}
                          loading="lazy"
                          decoding="async"
                          className={`block w-full h-full object-cover ${theme.objectPositionClass}`}
                        />
                      </div>
                      <figcaption
                        className="px-4 sm:px-5 pt-1.5 text-[10.5px] italic leading-tight"
                        style={{ color: theme.captionColor }}
                      >
                        Hình minh họa được tạo bằng AI
                      </figcaption>
                    </figure>

                    {/* Nội dung học thuật nhỏ gọn, dễ đọc */}
                    <div className="px-4 sm:px-5 pt-2.5 pb-3 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className="text-[10px] font-extrabold uppercase tracking-[0.13em]"
                          style={{ color: theme.accentText }}
                        >
                          {program.code}
                        </p>
                        <span
                          className="w-5 h-1 rounded-full shrink-0"
                          style={{ backgroundColor: theme.accent }}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-1 text-[17px] sm:text-[18.5px] font-extrabold uppercase tracking-[0.01em] text-[#102B46] leading-snug">
                        {program.title}
                      </h3>

                      <ul className="mt-2 space-y-1">
                        {program.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] sm:text-[13.5px] text-[#102B46]/88 leading-[1.42]"
                          >
                            <span
                              className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: theme.accent }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Duy nhất 01 nút khám phá tích hợp bản đồ chương trình theo từng môn học */}
                  <div
                    className="relative z-10 px-4 sm:px-5 py-3.5 border-t flex items-center"
                    style={{ borderColor: theme.divider }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenCurriculumMap(program.id)}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[11.5px] font-bold uppercase tracking-[0.04em] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.primaryBtnClass}`}
                    >
                      <MapIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>
                        {program.id === 'tin-hoc'
                          ? 'Khám phá môn Tin học'
                          : 'Khám phá môn Công nghệ'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

