import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, SITE_INFO } from '../data/uedData';

interface HeroBannerProps {
  onExploreClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExploreClick }) => {
  return (
    <section id="trang-chu" className="w-full bg-[#164B82]">
      {/* A. Khu vực chữ phía trên (~30% chiều cao banner, gọn gàng để ảnh trường xuất hiện nhiều ngay màn hình đầu tiên) */}
      <div className="w-full bg-[#164B82] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-7 text-center">
          <p className="text-[#D9A62E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em]">
            {SITE_INFO.heroKicker}
          </p>

          <h1 className="mt-2 text-white font-extrabold uppercase tracking-[0.015em] leading-[1.12] text-[22px] sm:text-[32px] md:text-[38px] lg:text-[42px] xl:text-[46px]">
            <span className="block md:whitespace-nowrap">{SITE_INFO.heroTitleLine1}</span>
            <span className="block md:whitespace-nowrap">{SITE_INFO.heroTitleLine2}</span>
          </h1>

          <p className="mt-2.5 text-white/90 text-[13.5px] sm:text-[14.5px] lg:text-[15px] max-w-3xl mx-auto leading-snug font-normal">
            {SITE_INFO.heroDescription}
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 bg-[#D9A62E] text-[#102B46] text-[11.5px] sm:text-xs font-bold uppercase tracking-[0.08em] px-6 py-2.5 rounded-none hover:bg-[#e5b53d] active:translate-y-[1px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <span>{SITE_INFO.heroCta}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* B. Khu vực hình ảnh phía dưới (~70% chiều cao banner) */}
      <div className="w-full overflow-hidden bg-[#F7F6F2]">
        <img
          src={ASSETS.campus}
          alt="Toàn cảnh Trường Đại học Sư phạm – Đại học Đà Nẵng nhìn từ cổng chính"
          className="block w-full h-[240px] sm:h-[380px] md:h-[460px] lg:h-[520px] xl:h-[560px] object-cover object-[50%_76%]"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
};
