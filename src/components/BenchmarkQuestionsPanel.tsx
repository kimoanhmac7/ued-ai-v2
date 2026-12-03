import React, { useState } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import {
  BENCHMARK_QUESTION_GROUPS,
  BENCHMARK_QUESTIONS_META,
} from '../data/benchmarkQuestionsData';

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
};

export const BenchmarkQuestionsPanel: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyQuestion = async (code: string, question: string) => {
    const ok = await copyTextToClipboard(question);
    if (ok) {
      setCopiedCode(code);
      window.setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? null : prev));
      }, 1800);
    }
  };

  return (
    <section
      id="bo-20-cau-hoi-kiem-thu"
      aria-label={BENCHMARK_QUESTIONS_META.title}
      className="bg-white rounded-2xl border border-[#102B46]/15 shadow-[0_4px_16px_rgba(16,43,70,0.04)] overflow-hidden"
    >
      {/* Mặc định thu gọn toàn bộ khu vực */}
      <details className="[&[open]>summary_.bench-root-chevron]:rotate-180">
        <summary className="list-none cursor-pointer select-none px-5 sm:px-6 py-4 sm:py-5 flex items-start sm:items-center justify-between gap-4 hover:bg-[#F7F6F2]/60 transition-colors">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-[0.02em] text-[#102B46]">
              {BENCHMARK_QUESTIONS_META.title}
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#102B46]/80 leading-relaxed max-w-4xl">
              {BENCHMARK_QUESTIONS_META.description}
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#102B46]/15 text-xs font-bold text-[#164B82] shrink-0">
            <span>Xem chi tiết</span>
            <ChevronDown
              className="bench-root-chevron w-4 h-4 transition-transform duration-150"
              aria-hidden="true"
            />
          </span>
        </summary>

        <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-[#102B46]/12 bg-[#F7F6F2]/55 space-y-4">
          {/* Bốn nhóm câu hỏi mặc định thu gọn */}
          <div className="space-y-2.5">
            {BENCHMARK_QUESTION_GROUPS.map((group) => (
              <details
                key={group.id}
                className="rounded-xl border border-[#102B46]/15 bg-white overflow-hidden [&[open]>summary_.bench-group-chevron]:rotate-180"
              >
                <summary className="list-none cursor-pointer select-none px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-[#F7F6F2]/70 transition-colors">
                  <span className="text-sm sm:text-[15px] font-bold text-[#102B46]">
                    {group.title}
                  </span>
                  <ChevronDown
                    className="bench-group-chevron w-4 h-4 text-[#164B82] shrink-0 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </summary>

                <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-[#102B46]/10 space-y-2 bg-[#F7F6F2]/40">
                  {group.items.map((item) => {
                    const isCopied = copiedCode === item.code;
                    return (
                      <details
                        key={item.code}
                        className="rounded-lg border border-[#102B46]/12 bg-white overflow-hidden [&[open]>summary_.bench-item-chevron]:rotate-180"
                      >
                        <summary className="list-none cursor-pointer select-none px-3.5 py-2.5 flex items-start justify-between gap-3 hover:bg-[#F7F6F2]/60 transition-colors">
                          <div className="text-[13px] sm:text-[13.5px] text-[#102B46] leading-snug">
                            <span className="font-extrabold text-[#164B82] mr-2">
                              {item.code}
                            </span>
                            <span className="font-medium">{item.question}</span>
                          </div>
                          <ChevronDown
                            className="bench-item-chevron w-4 h-4 text-[#102B46]/60 shrink-0 mt-0.5 transition-transform duration-150"
                            aria-hidden="true"
                          />
                        </summary>

                        <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#102B46]/10 space-y-2.5 text-[13px] text-[#102B46]">
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => handleCopyQuestion(item.code, item.question)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7F6F2] hover:bg-[#164B82] text-[#164B82] hover:text-white border border-[#102B46]/15 text-xs font-semibold transition-colors cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Đã sao chép câu hỏi</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Sao chép câu hỏi</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="rounded-lg bg-[#F7F6F2]/80 border border-[#102B46]/10 p-3 space-y-1.5">
                            <p className="leading-relaxed">
                              <strong className="font-bold text-[#102B46]">
                                Đáp án tham chiếu:{' '}
                              </strong>
                              <span className="text-[#102B46]/90">
                                {item.referenceAnswer}
                              </span>
                            </p>
                            <p className="leading-relaxed">
                              <strong className="font-bold text-[#164B82]">
                                Nguồn đối chiếu dự kiến:{' '}
                              </strong>
                              <span className="text-[#102B46]/85">
                                {item.expectedSource}
                              </span>
                            </p>
                          </div>
                        </div>
                      </details>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>

          {/* Ghi chú học thuật */}
          <div className="pt-3.5 border-t border-[#102B46]/12 text-xs text-[#102B46]/80 leading-relaxed space-y-1.5">
            <p className="font-bold text-[#102B46]">Mã tài liệu:</p>
            <ul className="list-disc pl-5 space-y-0.5">
              {BENCHMARK_QUESTIONS_META.documentCodes.map((docCode) => (
                <li key={docCode}>{docCode}</li>
              ))}
            </ul>
            {BENCHMARK_QUESTIONS_META.academicNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
};
