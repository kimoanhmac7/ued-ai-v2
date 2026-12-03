import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Reveal } from './Reveal';

const FIGURE_01_SRC = '/assets/aistudio/image_e816298b.png';
const FIGURE_01_CAPTION =
  'Hình 01 – Sinh viên Khoa Giáo dục Tiểu học – Mầm non, Trường Đại học Sư phạm – Đại học Đà Nẵng trong buổi gặp mặt truyền thống nhân ngày Nhà giáo Việt Nam 20/11.';

export const ProjectIntro: React.FC = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  return (
    <section
      id="gioi-thieu"
      className="w-full bg-white py-11 sm:py-14 lg:py-16 border-t border-[#102B46]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Cột nội dung Editorial */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#164B82]">
                  GIỚI THIỆU DỰ ÁN UED AI
                </p>

                <h2 className="mt-2 text-xl sm:text-2xl lg:text-[30px] font-extrabold uppercase tracking-[0.01em] text-[#102B46] leading-[1.2] text-balance">
                  KẾT NỐI TRI THỨC – KIẾN TẠO TƯƠNG LAI
                </h2>

                {/* Đường kẻ vàng đồng tạo điểm nhấn */}
                <div className="mt-3.5 w-16 h-[3px] bg-[#D9A62E]" aria-hidden="true" />

                <div className="mt-5 space-y-3.5 text-[14.5px] sm:text-[15px] text-[#102B46]/85 leading-[1.7] max-w-2xl">
                  <p>
                    <strong className="font-semibold text-[#102B46]">UED AI</strong> là sản phẩm
                    nghiên cứu ứng dụng trí tuệ nhân tạo nhằm hỗ trợ truy vấn, khai thác và phân
                    tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.
                  </p>
                  <p>
                    Hệ thống hướng đến việc hỗ trợ sinh viên sư phạm, giáo viên và người nghiên cứu
                    giáo dục tiếp cận tài liệu chính thức, đối chiếu yêu cầu cần đạt, phân tích cấu
                    trúc chương trình và kiểm chứng chất lượng câu trả lời của trí tuệ nhân tạo.
                  </p>
                </div>
              </div>

              {/* Metadata học thuật dạng văn bản sạch, không pill */}
              <div className="mt-7 pt-5 border-t border-[#102B46]/12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#102B46]/55">
                    Cơ sở đào tạo
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#102B46]">
                    Trường Đại học Sư phạm – ĐHĐN
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#102B46]/55">
                    Phạm vi nghiên cứu
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#102B46]">
                    Tin học &amp; Công nghệ · Lớp 3, 4, 5
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#102B46]/55">
                    Văn bản căn cứ
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#102B46]">
                    CTGDPT 2018 (Cấp tiểu học)
                  </p>
                </div>
              </div>
            </div>

            {/* Cột hình ảnh — Tư liệu ảnh tập thể sinh viên thực tế */}
            <figure className="lg:col-span-5 flex flex-col">
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                title="Nhấn để xem ảnh kích thước lớn"
                aria-label={`Xem ảnh kích thước lớn: ${FIGURE_01_CAPTION}`}
                className="group block w-full aspect-[17/10] rounded-[14px] overflow-hidden border border-[#102B46]/10 bg-white shadow-[0_14px_34px_-10px_rgba(16,43,70,0.22),0_4px_12px_-4px_rgba(16,43,70,0.08)] transition-all duration-300 hover:shadow-[0_20px_42px_-12px_rgba(16,43,70,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82] cursor-zoom-in"
              >
                <img
                  src={FIGURE_01_SRC}
                  alt={FIGURE_01_CAPTION}
                  width={1920}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-full object-cover object-[50%_70%]"
                />
              </button>
              <figcaption className="mt-2.5 text-[12px] text-[#102B46]/65 italic leading-relaxed">
                {FIGURE_01_CAPTION}
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>

      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={FIGURE_01_CAPTION}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#0A192A]/88 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Đóng xem ảnh lớn"
            className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#102B46] shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="max-w-6xl w-full flex flex-col items-center"
          >
            <div className="rounded-[14px] overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] bg-white">
              <img
                src={FIGURE_01_SRC}
                alt={FIGURE_01_CAPTION}
                width={1920}
                height={1280}
                className="block max-w-full max-h-[82vh] w-auto h-auto object-contain"
              />
            </div>
            <p className="mt-3 text-center text-[13px] sm:text-[14px] text-white/90 max-w-3xl px-2 leading-relaxed">
              {FIGURE_01_CAPTION}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

