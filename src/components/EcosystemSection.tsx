import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckSquare,
  ClipboardCheck,
  Compass,
  FileText,
  GitCompare,
  HelpCircle,
  Home,
  LayoutGrid,
  Map,
  NotebookPen,
} from 'lucide-react';
import {
  ECOSYSTEM_GROUPS,
  ECOSYSTEM_MODULES,
  EcosystemModule,
} from '../data/uedData';
import { Reveal } from './Reveal';

interface EcosystemSectionProps {
  onSelectModule: (mod: EcosystemModule) => void;
}

const renderModuleIcon = (key: EcosystemModule['iconKey']) => {
  const props = { className: 'w-4 h-4 sm:w-[18px] sm:h-[18px]', strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (key) {
    case 'home':
      return <Home {...props} />;
    case 'bot':
      return <Bot {...props} />;
    case 'library':
      return <BookOpen {...props} />;
    case 'map':
      return <Map {...props} />;
    case 'checklist':
      return <CheckSquare {...props} />;
    case 'compare':
      return <GitCompare {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'help':
      return <HelpCircle {...props} />;
    case 'shield':
      return <ClipboardCheck {...props} />;
    case 'chart':
      return <LayoutGrid {...props} />;
    case 'journal':
      return <NotebookPen {...props} />;
    case 'file':
      return <FileText {...props} />;
  }
};

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({
  onSelectModule,
}) => {
  return (
    <section
      id="he-sinh-thai"
      className="w-full bg-[#F7F6F2] py-11 sm:py-14 lg:py-16 border-t border-[#102B46]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#102B46]/15">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#164B82]">
                KIẾN TRÚC MỞ RỘNG 12 PHÂN HỆ CHỨC NĂNG
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl lg:text-[30px] font-extrabold uppercase tracking-[0.01em] text-[#102B46] leading-tight">
                KHÁM PHÁ HỆ SINH THÁI UED AI
              </h2>
            </div>
            <p className="text-[13.5px] text-[#102B46]/75 max-w-xl leading-relaxed">
              12 phân hệ được quy hoạch theo 03 nhóm mục đích sử dụng. Trong giai đoạn hiện tại,
              phân hệ Trang chủ đã hoàn thiện; các phân hệ chuyên môn tiếp theo đang trong lộ trình
              phát triển.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 space-y-10">
          {ECOSYSTEM_GROUPS.map((group, groupIndex) => {
            const modules = ECOSYSTEM_MODULES.filter((m) => m.group === group.id);

            return (
              <Reveal key={group.id} delayMs={groupIndex * 60}>
                <div>
                  {/* Tiêu đề nhóm */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#102B46]/15">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#D9A62E] bg-[#102B46] px-2 py-0.5">
                        {group.code}
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-[0.01em] text-[#102B46]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#102B46]/70">
                      {group.subtitle}
                    </p>
                  </div>

                  {/* Nhóm I */}
                  {group.id === 'portal-ai' && (
                    <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                      {modules.map((mod, idx) => (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onSelectModule(mod)}
                          className={`text-left border transition-colors duration-150 p-5 sm:p-6 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82] ${
                            idx === 0
                              ? 'lg:col-span-5 bg-[#164B82] text-white border-[#164B82] hover:bg-[#134070]'
                              : 'bg-white text-[#102B46] border-[#102B46]/12 hover:border-[#164B82]'
                          } ${idx === 1 ? 'lg:col-span-4' : idx === 2 ? 'lg:col-span-3' : ''}`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span
                                className={`text-[11px] font-bold tabular-nums tracking-[0.12em] ${
                                  idx === 0 ? 'text-[#D9A62E]' : 'text-[#164B82]'
                                }`}
                              >
                                PHÂN HỆ {mod.number}
                              </span>
                              <span
                                className={
                                  idx === 0 ? 'text-white/90' : 'text-[#164B82]'
                                }
                              >
                                {renderModuleIcon(mod.iconKey)}
                              </span>
                            </div>

                            <h4 className="mt-3 text-[16.5px] font-extrabold tracking-tight">
                              {mod.number}. {mod.name}
                            </h4>

                            <p
                              className={`mt-2 text-[13.5px] leading-relaxed ${
                                idx === 0 ? 'text-white/85' : 'text-[#102B46]/75'
                              }`}
                            >
                              {mod.description}
                            </p>
                          </div>

                          <div
                            className={`mt-5 pt-3 border-t flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.1em] ${
                              idx === 0
                                ? 'border-white/15 text-[#D9A62E]'
                                : mod.status === 'active'
                                  ? 'border-[#164B82]/20 text-[#164B82]'
                                  : 'border-[#102B46]/10 text-[#102B46]/65'
                            }`}
                          >
                            <span>
                              {mod.id === '01'
                                ? 'TRANG HIỆN TẠI'
                                : mod.status === 'active'
                                  ? 'ĐÃ TRIỂN KHAI'
                                  : 'ĐANG PHÁT TRIỂN'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Nhóm II */}
                  {group.id === 'curriculum-analysis' && (
                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#102B46]/12 border border-[#102B46]/12">
                      {modules.map((mod) => {
                        const isActiveMod = mod.status === 'active';
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => onSelectModule(mod)}
                            className={`text-left p-5 sm:p-6 transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#164B82] ${
                              isActiveMod
                                ? 'bg-white hover:bg-[#F7F6F2] ring-1 ring-inset ring-[#164B82]/30'
                                : 'bg-white hover:bg-[#FCFBF8]'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div
                                className={`w-10 h-10 border flex items-center justify-center shrink-0 ${
                                  isActiveMod
                                    ? 'bg-[#164B82] border-[#164B82] text-white'
                                    : 'bg-[#F7F6F2] border-[#102B46]/12 text-[#164B82]'
                                }`}
                              >
                                {renderModuleIcon(mod.iconKey)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#164B82] tabular-nums">
                                    Phân hệ {mod.number}
                                  </span>
                                  <span
                                    className={`inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] ${
                                      isActiveMod
                                        ? 'text-[#164B82] bg-[#D9A62E]/25 px-1.5 py-0.5'
                                        : 'text-[#102B46]/60'
                                    }`}
                                  >
                                    <span>{isActiveMod ? 'ĐÃ TRIỂN KHAI' : 'ĐANG PHÁT TRIỂN'}</span>
                                    {isActiveMod && (
                                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                    )}
                                  </span>
                                </div>
                                <h4 className="mt-1 text-[16.5px] font-extrabold text-[#102B46]">
                                  {mod.number}. {mod.name}
                                </h4>
                                <p className="mt-1.5 text-[13.5px] text-[#102B46]/75 leading-relaxed">
                                  {mod.description}
                                </p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Nhóm III */}
                  {group.id === 'testing-reporting' && (
                    <div className="mt-5 bg-white border border-[#102B46]/12 divide-y divide-[#102B46]/10">
                      {modules.map((mod) => {
                        const isActiveMod = mod.status === 'active';
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => onSelectModule(mod)}
                            className="w-full text-left px-5 py-4 hover:bg-[#F7F6F2]/70 transition-colors duration-150 grid grid-cols-1 md:grid-cols-12 gap-3 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#164B82]"
                          >
                            <div className="md:col-span-4 flex items-center gap-3.5">
                              <span className="text-base font-extrabold text-[#164B82] tabular-nums w-7 shrink-0">
                                {mod.number}
                              </span>
                              <span className="text-[#164B82] shrink-0">
                                {renderModuleIcon(mod.iconKey)}
                              </span>
                              <h4 className="text-[15px] font-bold text-[#102B46]">
                                {mod.name}
                              </h4>
                            </div>
                            <p className="md:col-span-6 text-[13.5px] text-[#102B46]/75 leading-relaxed">
                              {mod.description}
                            </p>
                            <div className="md:col-span-2 flex items-center md:justify-end gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em]">
                              <span
                                className={
                                  isActiveMod
                                    ? 'text-[#164B82] bg-[#D9A62E]/25 px-1.5 py-0.5'
                                    : 'text-[#102B46]/65'
                                }
                              >
                                {isActiveMod ? 'ĐÃ TRIỂN KHAI' : 'ĐANG PHÁT TRIỂN'}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
