import React from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { SITE_INFO } from '../data/uedData';

interface TopUtilityBarProps {
  zoomPercent: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
}

export const TopUtilityBar: React.FC<TopUtilityBarProps> = ({
  zoomPercent,
  onZoomIn,
  onZoomOut,
  onZoomReset,
}) => {
  const isMin = zoomPercent <= 70;
  const isMax = zoomPercent >= 150;
  const isDefault = zoomPercent === 100;

  return (
    <div className="w-full bg-[#102B46] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 sm:h-9 flex items-center justify-between gap-3">
        <p className="text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.1em] uppercase text-white/95 truncate">
          {SITE_INFO.university}
        </p>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden xl:inline-block text-[11px] tracking-[0.08em] uppercase text-[#D9A62E] font-medium whitespace-nowrap">
            {SITE_INFO.slogan}
          </span>

          {/* Công cụ Zoom Website (70% - 150%) */}
          <div
            className="flex items-center border border-white/20 bg-white/5 h-6"
            role="group"
            aria-label="Công cụ điều chỉnh tỷ lệ hiển thị website"
          >
            <button
              type="button"
              onClick={onZoomOut}
              disabled={isMin}
              title="Thu nhỏ giao diện (−10%)"
              aria-label="Thu nhỏ giao diện (−10%)"
              className="w-6 h-full inline-flex items-center justify-center text-white/90 hover:bg-white/15 hover:text-[#D9A62E] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white/90 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D9A62E]"
            >
              <Minus className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
            </button>

            <span
              className="px-2 text-[11px] font-bold tabular-nums text-white/95 border-x border-white/15 select-none min-w-[42px] text-center leading-none"
              aria-live="polite"
              title="Tỷ lệ hiển thị hiện tại"
            >
              {zoomPercent}%
            </span>

            <button
              type="button"
              onClick={onZoomIn}
              disabled={isMax}
              title="Phóng to giao diện (+10%)"
              aria-label="Phóng to giao diện (+10%)"
              className="w-6 h-full inline-flex items-center justify-center text-white/90 hover:bg-white/15 hover:text-[#D9A62E] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white/90 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D9A62E]"
            >
              <Plus className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onZoomReset}
              disabled={isDefault}
              title="Khôi phục tỷ lệ mặc định 100%"
              aria-label="Khôi phục tỷ lệ mặc định 100%"
              className="w-6 h-full inline-flex items-center justify-center border-l border-white/15 text-[#D9A62E] hover:bg-white/15 disabled:opacity-40 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D9A62E]"
            >
              <RotateCcw className="w-3 h-3" strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
