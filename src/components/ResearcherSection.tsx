import React from 'react';
import { UserRound } from 'lucide-react';
import { RESEARCHER_FIELDS } from '../data/uedData';
import { Reveal } from './Reveal';

export const ResearcherSection: React.FC = () => {
  return (
    <section
      id="nguoi-thuc-hien"
      className="w-full bg-white py-11 sm:py-14 lg:py-16 border-t border-[#102B46]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Khung ảnh người thực hiện (3:4) */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="flex-1 min-h-[260px] bg-[#F7F6F2] border border-[#102B46]/15 p-6 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 bg-white border border-[#164B82]/25 flex items-center justify-center text-[#164B82]">
                  <UserRound className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#164B82]">
                  ẢNH NGƯỜI THỰC HIỆN
                </p>
                <p className="mt-1.5 text-xs text-[#102B46]/65 max-w-[220px] leading-relaxed">
                  Vị trí chờ bổ sung ảnh chân dung sinh viên thực hiện đề tài nghiên cứu.
                </p>
              </div>
            </div>

            {/* Hồ sơ học thuật chuẩn mực */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#164B82]">
                  HỒ SƠ NGHIÊN CỨU HỌC PHẦN
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl lg:text-[30px] font-extrabold uppercase tracking-[0.01em] text-[#102B46] leading-tight">
                  NGƯỜI THỰC HIỆN
                </h2>
                <div className="mt-3.5 w-16 h-[3px] bg-[#D9A62E]" aria-hidden="true" />
                <p className="mt-3.5 text-[13.5px] text-[#102B46]/75 leading-relaxed max-w-2xl">
                  Thông tin tác giả, giảng viên hướng dẫn và đơn vị chuyên môn thuộc Trường Đại học
                  Sư phạm – Đại học Đà Nẵng sẽ được cập nhật đầy đủ tại đây khi hoàn thiện hồ sơ
                  báo cáo học phần.
                </p>
              </div>

              <dl className="mt-6 border-t border-[#102B46]/15 divide-y divide-[#102B46]/12">
                {RESEARCHER_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#102B46]/65">
                      {field.label}
                    </dt>
                    <dd
                      className={`sm:col-span-8 text-[14.5px] ${
                        field.isPlaceholder
                          ? 'text-[#102B46]/50 italic'
                          : 'text-[#102B46] font-semibold'
                      }`}
                    >
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
