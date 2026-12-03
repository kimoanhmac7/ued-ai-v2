import React from 'react';
import { Download } from 'lucide-react';
import { ASSETS, NAV_ITEMS, SITE_INFO } from '../data/uedData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#102B46] text-white border-t-4 border-[#D9A62E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-9 border-b border-white/15">
          {/* Cột 1: Logo UED gốc + Tên thương hiệu + Slogan + Đề tài */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.logo}
                alt="Logo Trường Đại học Sư phạm – Đại học Đà Nẵng"
                className="h-10 w-10 object-contain shrink-0 bg-white/5 p-0.5"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-lg font-extrabold tracking-tight uppercase text-white">
                  {SITE_INFO.brand}
                </p>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#D9A62E]">
                  {SITE_INFO.slogan}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/55">
                Đề tài nghiên cứu học phần
              </p>
              <p className="mt-1 text-[13.5px] text-white/90 leading-relaxed max-w-md">
                {SITE_INFO.heroDescription}
              </p>
            </div>

            <div className="pt-1">
              <a
                href="/UED_AI.html"
                download="UED_AI.html"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D9A62E]/70 text-[#D9A62E] text-[11px] font-bold uppercase tracking-[0.08em] hover:bg-[#D9A62E] hover:text-[#102B46] transition-colors duration-150"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span>Tải bản HTML độc lập (UED_AI.html)</span>
              </a>
            </div>
          </div>

          {/* Cột 2: Liên kết điều hướng nhanh */}
          <div className="md:col-span-3">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#D9A62E]">
              ĐIỀU HƯỚNG NHANH
            </h3>
            <ul className="mt-3.5 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="text-[13.5px] text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#nguoi-thuc-hien"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#nguoi-thuc-hien');
                  }}
                  className="text-[13.5px] text-white/80 hover:text-white transition-colors"
                >
                  NGƯỜI THỰC HIỆN
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3: Khu vực thông tin liên hệ chờ bổ sung */}
          <div className="md:col-span-4">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#D9A62E]">
              THÔNG TIN LIÊN HỆ
            </h3>
            <dl className="mt-3.5 space-y-2.5 text-[13.5px]">
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.1em] text-white/55">
                  Đơn vị đào tạo
                </dt>
                <dd className="mt-0.5 text-white/90">
                  Trường Đại học Sư phạm – Đại học Đà Nẵng
                </dd>
              </div>
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.1em] text-white/55">
                  Học phần
                </dt>
                <dd className="mt-0.5 text-white/90">{SITE_INFO.courseName}</dd>
              </div>
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.1em] text-white/55">
                  Email / Liên hệ nhóm thực hiện
                </dt>
                <dd className="mt-0.5 text-white/60 italic">
                  Chờ bổ sung thông tin liên hệ
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Tuyên bố học thuật rõ ràng */}
        <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-white/75 leading-relaxed">
          <p className="max-w-3xl text-white/90 font-medium">
            {SITE_INFO.disclaimer}
          </p>
          <p className="text-white/60 shrink-0">
            Giai đoạn 1 · Trang chủ &amp; Kiến trúc hệ thống 12 phân hệ
          </p>
        </div>
      </div>
    </footer>
  );
};
