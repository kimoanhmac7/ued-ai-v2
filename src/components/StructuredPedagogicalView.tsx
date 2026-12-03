import React, { useMemo } from 'react';
import {
  Award,
  BookOpen,
  ClipboardCheck,
  FileCheck2,
  Heart,
  Layers,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { EffectiveQueryMode } from '../data/assistantData';
import { DocumentCode } from '../data/knowledgeRepository';
import { ChatMarkdown } from './ChatMarkdown';

interface StructuredPedagogicalViewProps {
  content: string;
  mode: EffectiveQueryMode;
  viewAsTable?: boolean;
  onOpenCitation?: (docCode: DocumentCode, pageNumber: number) => void;
}

interface ParsedSection {
  id: string;
  level: 2 | 3 | 4;
  title: string;
  body: string;
  children: ParsedSection[];
}

type SemanticTone =
  | 'official'
  | 'analysis'
  | 'knowledge'
  | 'skills'
  | 'competency'
  | 'virtue'
  | 'assessment'
  | 'activity'
  | 'sources';

function foldLower(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function detectSemanticTone(title: string, mode: EffectiveQueryMode): SemanticTone {
  const f = foldLower(title);
  if (/can cu doi chieu nguon|nguon trich dan doi chieu/.test(f)) {
    return 'sources';
  }
  if (/yeu cau can dat nguyen van|can cu chuong trinh/.test(f)) {
    return 'official';
  }
  if (/kien thuc/.test(f)) {
    return 'knowledge';
  }
  if (/ki nang|ky nang/.test(f)) {
    return 'skills';
  }
  if (/pham chat/.test(f)) {
    return 'virtue';
  }
  if (/nang luc/.test(f)) {
    return 'competency';
  }
  if (/danh gia|minh chung|bieu hien/.test(f)) {
    return 'assessment';
  }
  if (/hoat dong\s*\d*/.test(f) && mode === 'teaching-activities') {
    return 'activity';
  }
  return 'analysis';
}

function getToneConfig(tone: SemanticTone, title: string) {
  switch (tone) {
    case 'official':
      return {
        wrapper: 'bg-[#F7FAFF] border-[#9BC1F7]',
        headerBg: 'bg-[#E7F1FF]/80 border-[#9BC1F7]/60',
        titleColor: 'text-[#164B82]',
        tag: 'Chính thức CTGDPT 2018',
        tagClass: 'text-[#164B82] bg-white border-[#9BC1F7]',
        icon: <FileCheck2 className="w-4 h-4 text-[#164B82] shrink-0" aria-hidden="true" />,
      };
    case 'knowledge':
      return {
        wrapper: 'bg-[#E7F1FF]/70 border-[#9BC1F7]',
        headerBg: 'bg-[#E7F1FF] border-[#9BC1F7]/60',
        titleColor: 'text-[#102B46]',
        tag: 'Kiến thức · Phân tích AI',
        tagClass: 'text-[#164B82] bg-white/90 border-[#9BC1F7]',
        icon: <BookOpen className="w-4 h-4 text-[#164B82] shrink-0" aria-hidden="true" />,
      };
    case 'skills':
      return {
        wrapper: 'bg-[#E5F5ED]/75 border-[#8ED1B2]',
        headerBg: 'bg-[#E5F5ED] border-[#8ED1B2]/60',
        titleColor: 'text-[#0F5132]',
        tag: 'Kĩ năng · Phân tích AI',
        tagClass: 'text-[#0F766E] bg-white/90 border-[#8ED1B2]',
        icon: <Wrench className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />,
      };
    case 'competency':
      return {
        wrapper: 'bg-[#F1E9FC]/80 border-[#C4B5FD]',
        headerBg: 'bg-[#F1E9FC] border-[#C4B5FD]/60',
        titleColor: 'text-[#4C1D95]',
        tag: 'Năng lực · Phân tích AI',
        tagClass: 'text-[#6D28D9] bg-white/90 border-[#C4B5FD]',
        icon: <Award className="w-4 h-4 text-[#6D28D9] shrink-0" aria-hidden="true" />,
      };
    case 'virtue':
      return {
        wrapper: 'bg-[#FCE8F0]/80 border-[#F3B6CE]',
        headerBg: 'bg-[#FCE8F0] border-[#F3B6CE]/60',
        titleColor: 'text-[#831843]',
        tag: 'Phẩm chất · Phân tích AI',
        tagClass: 'text-[#BE185D] bg-white/90 border-[#F3B6CE]',
        icon: <Heart className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />,
      };
    case 'assessment':
      return {
        wrapper: 'bg-[#FFF3D9]/80 border-[#EAC066]',
        headerBg: 'bg-[#FFF3D9] border-[#EAC066]/60',
        titleColor: 'text-[#784A06]',
        tag: 'Đánh giá · Phân tích AI',
        tagClass: 'text-[#92580A] bg-white/90 border-[#EAC066]',
        icon: <ClipboardCheck className="w-4 h-4 text-[#B48216] shrink-0" aria-hidden="true" />,
      };
    case 'activity':
      return {
        wrapper: 'bg-[#E5F5ED]/45 border-[#8ED1B2]',
        headerBg: 'bg-[#E5F5ED] border-[#8ED1B2]/70',
        titleColor: 'text-[#0F5132]',
        tag: 'Đề xuất vận dụng dạy học (AI)',
        tagClass: 'text-[#0F766E] bg-white border-[#8ED1B2]',
        icon: <Lightbulb className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />,
      };
    case 'sources':
      return {
        wrapper: 'bg-[#F7F6F2] border-[#102B46]/18',
        headerBg: 'bg-[#EDF2F8]/70 border-[#102B46]/12',
        titleColor: 'text-[#164B82]',
        tag: 'Đối chiếu nguồn',
        tagClass: 'text-[#164B82] bg-white border-[#102B46]/20',
        icon: <Layers className="w-4 h-4 text-[#164B82] shrink-0" aria-hidden="true" />,
      };
    default: {
      const isVerbSection = /dong tu|muc do/.test(foldLower(title));
      return {
        wrapper: 'bg-white border-[#C4B5FD]/70',
        headerBg: 'bg-[#F1E9FC]/55 border-[#C4B5FD]/45',
        titleColor: 'text-[#102B46]',
        tag: isVerbSection ? 'Phân tích của AI' : 'Ghi chú sư phạm',
        tagClass: 'text-[#6D28D9] bg-white border-[#C4B5FD]',
        icon: <Sparkles className="w-4 h-4 text-[#6D28D9] shrink-0" aria-hidden="true" />,
      };
    }
  }
}

function parseMarkdownSections(content: string): {
  preamble: string;
  sections: ParsedSection[];
} {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const preambleLines: string[] = [];
  const topSections: ParsedSection[] = [];
  let currentTop: ParsedSection | null = null;
  let currentSub: ParsedSection | null = null;
  let counter = 0;

  for (const line of lines) {
    const h2Match = /^##\s+(.+)$/.exec(line.trim());
    const h3Match = /^###\s+(.+)$/.exec(line.trim());
    const h4Match = /^####\s+(.+)$/.exec(line.trim());

    if (h2Match) {
      currentSub = null;
      currentTop = {
        id: `sec-${counter++}`,
        level: 2,
        title: h2Match[1].trim(),
        body: '',
        children: [],
      };
      topSections.push(currentTop);
      continue;
    }

    if (h3Match) {
      currentSub = null;
      const sec: ParsedSection = {
        id: `sec-${counter++}`,
        level: 3,
        title: h3Match[1].trim(),
        body: '',
        children: [],
      };
      // If we are inside an Activity (##), keep ### as child unless it's Căn cứ đối chiếu nguồn
      if (currentTop && currentTop.level === 2 && !/can cu doi chieu nguon/i.test(foldLower(sec.title))) {
        currentTop.children.push(sec);
        currentSub = sec;
      } else {
        currentTop = sec;
        topSections.push(currentTop);
      }
      continue;
    }

    if (h4Match && currentTop) {
      const sub: ParsedSection = {
        id: `sec-${counter++}`,
        level: 4,
        title: h4Match[1].trim(),
        body: '',
        children: [],
      };
      currentTop.children.push(sub);
      currentSub = sub;
      continue;
    }

    if (currentSub) {
      currentSub.body += (currentSub.body ? '\n' : '') + line;
    } else if (currentTop) {
      currentTop.body += (currentTop.body ? '\n' : '') + line;
    } else {
      preambleLines.push(line);
    }
  }

  return {
    preamble: preambleLines.join('\n').trim(),
    sections: topSections,
  };
}

interface ActivitySummaryFields {
  title: string;
  objective: string;
  duration: string;
  method: string;
  materials: string;
  rulesOrSteps: string;
  product: string;
  assessment: string;
  safety: string;
  processBody: string;
}

function extractActivitySummary(section: ParsedSection): ActivitySummaryFields {
  const fullText = [
    section.body,
    ...section.children.map((c) => `#### ${c.title}\n${c.body}`),
  ]
    .filter(Boolean)
    .join('\n');

  const lines = fullText.split('\n');
  const getField = (pattern: RegExp): string => {
    for (const line of lines) {
      const cleaned = line.trim().replace(/^(?:[-*•]|\d+[.)])\s*/, '');
      const match = pattern.exec(cleaned);
      if (match && match[1]) {
        return match[1].trim();
      }
    }
    return '';
  };

  // Extract 2-column markdown table if present
  const tableLines: string[] = [];
  let inTable = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      inTable = true;
      tableLines.push(line);
    } else if (inTable) {
      break;
    }
  }

  return {
    title: section.title,
    objective:
      getField(/^\*\*Mục tiêu(?: cụ thể)?:?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^Mục tiêu(?: cụ thể)?:\s*(.+)$/i),
    duration:
      getField(/^\*\*Thời lượng(?: dự kiến)?:?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^Thời lượng(?: dự kiến)?:\s*(.+)$/i),
    method:
      getField(/^\*\*Phương pháp(?: và (?:hình thức tổ chức|kĩ thuật dạy học))?:?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^Phương pháp(?: và (?:hình thức tổ chức|kĩ thuật dạy học))?:\s*(.+)$/i),
    materials:
      getField(/^\*\*Học liệu(?: và phương tiện)?:?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^Học liệu(?: và phương tiện)?:\s*(.+)$/i),
    rulesOrSteps:
      getField(/^\*\*(?:Luật chơi(?: hoặc|\/)\s*quy trình thực hành|Luật chơi|Quy trình thực hành):?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^(?:Luật chơi(?: hoặc|\/)\s*quy trình thực hành|Luật chơi|Quy trình thực hành):\s*(.+)$/i),
    product:
      getField(/^\*\*Sản phẩm(?: học tập(?: dự kiến)?)?:?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^Sản phẩm(?: học tập(?: dự kiến)?)?:\s*(.+)$/i),
    assessment:
      getField(/^\*\*(?:Tiêu chí và cách đánh giá|Cách tổ chức đánh giá|Đánh giá):?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^(?:Tiêu chí và cách đánh giá|Cách tổ chức đánh giá|Đánh giá):\s*(.+)$/i),
    safety:
      getField(/^\*\*Lưu ý an toàn:?\*\*\s*:?\s*(.+)$/i) ||
      getField(/^Lưu ý an toàn:\s*(.+)$/i),
    processBody: tableLines.join('\n'),
  };
}

export const StructuredPedagogicalView: React.FC<StructuredPedagogicalViewProps> = ({
  content,
  mode,
  viewAsTable = false,
  onOpenCitation,
}) => {
  const { preamble, sections } = useMemo(() => parseMarkdownSections(content), [content]);

  // Fallback gracefully during earliest streaming chunks before any ##/### header appears
  if (sections.length === 0) {
    return <ChatMarkdown content={content} onOpenCitation={onOpenCitation} />;
  }

  if (viewAsTable) {
    const hasActivitySections =
      mode === 'teaching-activities' &&
      sections.some((s) => detectSemanticTone(s.title, mode) === 'activity');

    if (hasActivitySections) {
      const activitySections = sections.filter(
        (s) => detectSemanticTone(s.title, mode) === 'activity'
      );
      const otherSections = sections.filter(
        (s) => detectSemanticTone(s.title, mode) !== 'activity'
      );

      return (
        <div className="space-y-3">
          {otherSections
            .filter((s) => detectSemanticTone(s.title, mode) === 'official')
            .map((sec) => {
              const cfg = getToneConfig('official', sec.title);
              return (
                <div
                  key={sec.id}
                  className={`rounded-xl border p-3.5 ${cfg.wrapper}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      {cfg.icon}
                      <h4 className={`text-[13.5px] font-extrabold ${cfg.titleColor}`}>
                        {sec.title}
                      </h4>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border ${cfg.tagClass}`}>
                      {cfg.tag}
                    </span>
                  </div>
                  <ChatMarkdown content={sec.body} onOpenCitation={onOpenCitation} />
                </div>
              );
            })}

          {activitySections.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-[#8ED1B2] bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-[12.5px]">
                <thead>
                  <tr className="bg-[#0F766E] text-white">
                    <th className="px-3 py-2.5 font-bold border-r border-white/15 min-w-[150px]">
                      Hoạt động
                    </th>
                    <th className="px-3 py-2.5 font-bold border-r border-white/15 min-w-[160px]">
                      Mục tiêu &amp; Thời lượng
                    </th>
                    <th className="px-3 py-2.5 font-bold border-r border-white/15 min-w-[170px]">
                      Phương pháp &amp; Học liệu
                    </th>
                    <th className="px-3 py-2.5 font-bold border-r border-white/15 min-w-[260px]">
                      Tiến trình GV – HS
                    </th>
                    <th className="px-3 py-2.5 font-bold min-w-[180px]">
                      Sản phẩm &amp; Đánh giá
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102B46]/12">
                  {activitySections.map((sec, idx) => {
                    const summary = extractActivitySummary(sec);
                    return (
                      <tr key={sec.id} className={idx % 2 === 1 ? 'bg-[#E5F5ED]/30' : 'bg-white'}>
                        <td className="px-3 py-2.5 align-top font-bold text-[#102B46] border-r border-[#102B46]/10">
                          {summary.title}
                        </td>
                        <td className="px-3 py-2.5 align-top border-r border-[#102B46]/10 space-y-1.5">
                          {summary.duration && (
                            <p className="font-semibold text-[#0F766E]">{summary.duration}</p>
                          )}
                          {summary.objective ? (
                            <ChatMarkdown content={summary.objective} onOpenCitation={onOpenCitation} />
                          ) : (
                            <span className="text-[#102B46]/60">—</span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 align-top border-r border-[#102B46]/10 space-y-1.5">
                          {summary.method && (
                            <div>
                              <span className="font-semibold text-[#102B46]">Phương pháp: </span>
                              <span>{summary.method}</span>
                            </div>
                          )}
                          {summary.materials && (
                            <div>
                              <span className="font-semibold text-[#102B46]">Học liệu: </span>
                              <span>{summary.materials}</span>
                            </div>
                          )}
                          {summary.rulesOrSteps && (
                            <div>
                              <span className="font-semibold text-[#0F766E]">Luật chơi / Quy trình: </span>
                              <span>{summary.rulesOrSteps}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-2.5 align-top border-r border-[#102B46]/10">
                          {summary.processBody ? (
                            <ChatMarkdown
                              content={summary.processBody}
                              onOpenCitation={onOpenCitation}
                            />
                          ) : (
                            <ChatMarkdown content={sec.body} onOpenCitation={onOpenCitation} />
                          )}
                        </td>
                        <td className="px-3 py-2.5 align-top space-y-1.5">
                          {summary.product && (
                            <div>
                              <span className="font-semibold text-[#102B46]">Sản phẩm: </span>
                              <span>{summary.product}</span>
                            </div>
                          )}
                          {summary.assessment && (
                            <div>
                              <span className="font-semibold text-[#92580A]">Đánh giá: </span>
                              <span>{summary.assessment}</span>
                            </div>
                          )}
                          {summary.safety && (
                            <div>
                              <span className="font-semibold text-[#B45309]">An toàn: </span>
                              <span>{summary.safety}</span>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {otherSections
            .filter((s) => detectSemanticTone(s.title, mode) === 'sources')
            .map((sec) => (
              <div
                key={sec.id}
                className="rounded-xl border border-[#102B46]/15 bg-[#F7F6F2] p-3.5"
              >
                <h4 className="text-[13px] font-bold text-[#164B82] mb-1">{sec.title}</h4>
                <ChatMarkdown content={sec.body} onOpenCitation={onOpenCitation} />
              </div>
            ))}
        </div>
      );
    }

    // Table view for outcome-analysis (7 dimensions)
    return (
      <div className="overflow-x-auto rounded-xl border border-[#C4B5FD] bg-white shadow-xs">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead>
            <tr className="bg-[#5B21B6] text-white">
              <th className="px-3.5 py-2.5 font-bold border-r border-white/15 w-[240px]">
                Thành phần phân tích
              </th>
              <th className="px-3.5 py-2.5 font-bold border-r border-white/15 w-[150px]">
                Phân loại
              </th>
              <th className="px-3.5 py-2.5 font-bold">Nội dung chi tiết</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#102B46]/12">
            {sections.map((sec) => {
              const tone = detectSemanticTone(sec.title, mode);
              const cfg = getToneConfig(tone, sec.title);
              const combinedBody = [
                sec.body.trim(),
                ...sec.children.map((c) => `**${c.title}**\n${c.body.trim()}`),
              ]
                .filter(Boolean)
                .join('\n\n');

              return (
                <tr key={sec.id} className="bg-white hover:bg-[#F7F6F2]/50">
                  <td className="px-3.5 py-2.5 align-top border-r border-[#102B46]/10 font-bold text-[#102B46]">
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5">{cfg.icon}</span>
                      <span>{sec.title}</span>
                    </div>
                  </td>
                  <td className="px-3.5 py-2.5 align-top border-r border-[#102B46]/10">
                    <span
                      className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md border ${cfg.tagClass}`}
                    >
                      {cfg.tag}
                    </span>
                  </td>
                  <td className="px-3.5 py-2.5 align-top">
                    <ChatMarkdown content={combinedBody} onOpenCitation={onOpenCitation} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  // Default Rich Pastel Card View
  return (
    <div className="space-y-3">
      {preamble && (
        <div className="text-[13.5px] text-[#102B46]/90">
          <ChatMarkdown content={preamble} onOpenCitation={onOpenCitation} />
        </div>
      )}

      {sections.map((sec) => {
        const tone = detectSemanticTone(sec.title, mode);
        const cfg = getToneConfig(tone, sec.title);

        return (
          <section
            key={sec.id}
            className={`rounded-2xl border overflow-hidden shadow-[0_2px_10px_rgba(16,43,70,0.04)] ${cfg.wrapper}`}
          >
            <div
              className={`px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${cfg.headerBg}`}
            >
              <div className="flex items-center gap-2 min-w-0">
                {cfg.icon}
                <h4 className={`text-[13.5px] sm:text-[14px] font-extrabold ${cfg.titleColor}`}>
                  {sec.title}
                </h4>
              </div>
              <span
                className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border shrink-0 ${cfg.tagClass}`}
              >
                {cfg.tag}
              </span>
            </div>

            <div className="px-4 py-3 space-y-2.5">
              {sec.body.trim() && (
                <ChatMarkdown content={sec.body.trim()} onOpenCitation={onOpenCitation} />
              )}

              {sec.children.length > 0 && (
                <div
                  className={`grid gap-2.5 ${
                    sec.children.length === 2
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {sec.children.map((child) => {
                    const childTone = detectSemanticTone(child.title, mode);
                    const childCfg = getToneConfig(childTone, child.title);
                    return (
                      <div
                        key={child.id}
                        className={`rounded-xl border p-3 ${childCfg.wrapper}`}
                      >
                        <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-[#102B46]/10">
                          <div className="flex items-center gap-1.5">
                            {childCfg.icon}
                            <h5 className={`text-[13px] font-bold ${childCfg.titleColor}`}>
                              {child.title}
                            </h5>
                          </div>
                        </div>
                        <ChatMarkdown
                          content={child.body.trim()}
                          onOpenCitation={onOpenCitation}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};
