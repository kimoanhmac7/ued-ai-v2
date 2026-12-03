import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Library,
} from 'lucide-react';
import { QUICK_ACCESS_ITEMS, QuickAccessItem } from '../data/uedData';

interface QuickAccessBarProps {
  onSelectItem: (item: QuickAccessItem) => void;
}

interface PastelQuickTheme {
  bg: string;
  borderClass: string;
  accent: string;
  divider: string;
  shadowClass: string;
  iconBg: string;
  Icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
    'aria-hidden'?: boolean;
  }>;
}

const PASTEL_QUICK_THEMES: Record<QuickAccessItem['iconKey'], PastelQuickTheme> = {
  ai: {
    bg: '#E7F1FF',
    borderClass: 'border-[#7CB0F5] hover:border-[#2F73D1]',
    accent: '#1854A6',
    divider: 'rgba(24, 84, 166, 0.2)',
    shadowClass:
      'shadow-[0_10px_24px_-12px_rgba(24,84,166,0.34),0_3px_8px_-3px_rgba(16,43,70,0.06)] hover:shadow-[0_18px_32px_-12px_rgba(24,84,166,0.44),0_6px_14px_-4px_rgba(16,43,70,0.08)]',
    iconBg: 'rgba(255, 255, 255, 0.9)',
    Icon: Bot,
  },
  library: {
    bg: '#E5F5ED',
    borderClass: 'border-[#76CFAA] hover:border-[#12734D]',
    accent: '#12734D',
    divider: 'rgba(18, 115, 77, 0.2)',
    shadowClass:
      'shadow-[0_10px_24px_-12px_rgba(18,115,77,0.3),0_3px_8px_-3px_rgba(16,43,70,0.06)] hover:shadow-[0_18px_32px_-12px_rgba(18,115,77,0.4),0_6px_14px_-4px_rgba(16,43,70,0.08)]',
    iconBg: 'rgba(255, 255, 255, 0.9)',
    Icon: Library,
  },
  evaluate: {
    bg: '#FFF3D9',
    borderClass: 'border-[#E8B14E] hover:border-[#B5680A]',
    accent: '#B5680A',
    divider: 'rgba(181, 104, 10, 0.2)',
    shadowClass:
      'shadow-[0_10px_24px_-12px_rgba(181,104,10,0.3),0_3px_8px_-3px_rgba(16,43,70,0.06)] hover:shadow-[0_18px_32px_-12px_rgba(181,104,10,0.4),0_6px_14px_-4px_rgba(16,43,70,0.08)]',
    iconBg: 'rgba(255, 255, 255, 0.9)',
    Icon: BarChart3,
  },
};

export const QuickAccessBar: React.FC<QuickAccessBarProps> = ({
  onSelectItem,
}) => {
  return (
    <section
      aria-label="Thanh truy cập nhanh các chức năng chính"
      className="w-full bg-[#F7F6F2] border-y border-[#102B46]/10 py-7 sm:py-8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {QUICK_ACCESS_ITEMS.map((item) => {
            const theme = PASTEL_QUICK_THEMES[item.iconKey];
            const CardIcon = theme.Icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                style={{ backgroundColor: theme.bg }}
                className={`group relative w-full h-full min-h-[196px] rounded-[16px] border-2 overflow-hidden flex flex-col justify-between text-center transition-all duration-200 ease-out hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#164B82] ${theme.borderClass} ${theme.shadowClass}`}
              >
                {/* Thanh nhấn màu pastel đồng bộ */}
                <span
                  className="h-1.5 w-full block shrink-0"
                  style={{ backgroundColor: theme.accent }}
                  aria-hidden="true"
                />

                <div className="flex-1 w-full px-5 py-6 flex flex-col items-center justify-center">
                  <span
                    className="w-14 h-14 rounded-2xl border flex items-center justify-center shadow-sm transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                    style={{
                      backgroundColor: theme.iconBg,
                      borderColor: theme.divider,
                      color: theme.accent,
                    }}
                    aria-hidden="true"
                  >
                    <CardIcon className="w-7 h-7" strokeWidth={1.9} />
                  </span>

                  <h2 className="mt-4 text-[17.5px] sm:text-[18.5px] font-extrabold uppercase tracking-[0.02em] text-[#102B46] leading-snug">
                    {item.title}
                  </h2>

                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#102B46]/80 leading-snug max-w-[260px]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center justify-center gap-2">
                    <span
                      className="w-9 h-[2px] rounded-full transition-all duration-200 group-hover:w-12"
                      style={{ backgroundColor: theme.accent }}
                      aria-hidden="true"
                    />
                    <span
                      className="inline-flex items-center transition-transform duration-200 ease-out group-hover:translate-x-1"
                      style={{ color: theme.accent }}
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
