import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CurriculumProgram, EcosystemModule } from '../data/uedData';

export type ModalTarget =
  | { type: 'module'; data: EcosystemModule }
  | { type: 'program'; data: CurriculumProgram }
  | null;

interface ModuleRoadmapModalProps {
  target: ModalTarget;
  onClose: () => void;
  onNavigateSection: (href: string) => void;
}

export const ModuleRoadmapModal: React.FC<ModuleRoadmapModalProps> = ({
  target,
  onClose,
  onNavigateSection,
}) => {
  useEffect(() => {
    if (!target) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B46]/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-[#102B46]/20 shadow-[0_24px_48px_rgba(16,43,70,0.28)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="bg-[#164B82] text-white px-5 py-3.5 flex items-center justify-between gap-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9A62E]">
            {target.type === 'module'
              ? `KIẾN TRÚC PHÂN HỆ ${target.data.number}`
              : target.data.code}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Đóng cửa sổ thông tin"
          >
            <X className="w-4 h-4" strokeWidth={1.8} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-7">
          {target.type === 'module' ? (
            <>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h3
                  id="modal-title"
                  className="text-lg sm:text-xl font-extrabold text-[#102B46]"
                >
                  {target.data.number}. {target.data.name}
                </h3>
                <span
                  className={`text-[11px] font-bold uppercase tracking-[0.1em] ${
                    target.data.status === 'active'
                      ? 'text-[#164B82]'
                      : 'text-[#D71920]'
                  }`}
                >
                  {target.data.status === 'active'
                    ? 'TRANG HIỆN TẠI'
                    : 'ĐANG PHÁT TRIỂN'}
                </span>
              </div>

              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#102B46]/60">
                {target.data.groupTitle}
              </p>

              <div className="mt-4 pt-4 border-t border-[#102B46]/12 space-y-4">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                    Mục đích &amp; Chức năng dự kiến
                  </h4>
                  <p className="mt-1.5 text-[14.5px] text-[#102B46]/85 leading-relaxed">
                    {target.data.description}
                  </p>
                </div>

                {target.data.details && target.data.details.length > 0 && (
                  <div className="bg-[#F7F6F2] border border-[#102B46]/12 p-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                      Nội dung đánh giá trọng tâm
                    </h4>
                    <ul className="mt-2.5 space-y-1.5">
                      {target.data.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-[13.5px] text-[#102B46]/85 leading-snug"
                        >
                          <span
                            className="mt-1.5 w-1.5 h-1.5 bg-[#D9A62E] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                    Lộ trình triển khai
                  </h4>
                  <p className="mt-1 text-[13.5px] text-[#102B46]/75 leading-relaxed">
                    {target.data.plannedScope}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <h3
                id="modal-title"
                className="text-lg sm:text-xl font-extrabold uppercase text-[#102B46]"
              >
                {target.data.title}
              </h3>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                {target.data.scopeLabel}
              </p>

              <div className="mt-4 pt-4 border-t border-[#102B46]/12">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#102B46]/65">
                  Định hướng khai thác trong hệ thống UED AI
                </p>
                <ul className="mt-2.5 space-y-2">
                  {target.data.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#102B46]/85 leading-relaxed"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#D9A62E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 bg-[#F7F6F2] border border-[#102B46]/12 p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#164B82]">
                    PHÂN HỆ ĐÃ TÍCH HỢP &amp; LỘ TRÌNH MỞ RỘNG
                  </p>
                  <p className="mt-1 text-xs text-[#102B46]/75 leading-relaxed">
                    Phân hệ 04 (Bản đồ tiến trình phát triển chương trình) đã sẵn sàng khai thác
                    trực tiếp. Các phân hệ chuyên sâu tiếp theo (05. Tra cứu yêu cầu cần đạt, 06. So
                    sánh chương trình, 07. Phân tích năng lực) sẽ được tích hợp ở các bước tiếp
                    theo.
                  </p>
                </div>
              </div>
            </>
          )}

          <div className="mt-6 pt-4 border-t border-[#102B46]/12 flex items-center justify-end gap-3">
            {target.type === 'program' && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateSection('#ban-do-chuong-trinh');
                }}
                className="px-4 py-2 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#164B82] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
              >
                Mở bản đồ chương trình
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#164B82] text-white text-[11.5px] font-bold uppercase tracking-[0.08em] hover:bg-[#102B46] transition-colors cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
