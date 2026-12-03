import React, { useState } from 'react';
import { Check, ChevronDown, Copy, X } from 'lucide-react';
import {
  AI_USAGE_LOG_GROUPS,
  AI_USAGE_LOG_META,
} from '../data/aiUsageLogData';

interface AiUsageLogPanelProps {
  onClose: () => void;
}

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

export const AiUsageLogPanel: React.FC<AiUsageLogPanelProps> = ({ onClose }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = async (id: string, content: string) => {
    const ok = await copyTextToClipboard(content);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    }
  };

  return (
    <div
      id="nhat-ky-su-dung-ai"
      className="mt-7 rounded-2xl border border-[#102B46]/15 bg-[#F7F6F2] p-5 sm:p-6"
      aria-label={AI_USAGE_LOG_META.title}
    >
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#102B46]/12">
        <div className="space-y-1.5">
          <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-[0.02em] text-[#102B46]">
            {AI_USAGE_LOG_META.title}
          </h3>
          <p className="text-[13px] font-semibold text-[#164B82]">
            Công cụ sử dụng: {AI_USAGE_LOG_META.tool}.
          </p>
          <p className="text-[13.5px] text-[#102B46]/80 leading-relaxed max-w-3xl">
            {AI_USAGE_LOG_META.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#102B46] text-[#102B46] hover:text-white border border-[#102B46]/15 text-xs font-semibold transition-colors cursor-pointer shrink-0"
          aria-label="Đóng Nhật ký sử dụng AI"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Thu gọn</span>
        </button>
      </div>

      {/* Hai nhóm prompt mặc định thu gọn */}
      <div className="mt-4 space-y-3">
        {AI_USAGE_LOG_GROUPS.map((group) => (
          <details
            key={group.id}
            className="rounded-xl border border-[#102B46]/15 bg-white overflow-hidden [&[open]>summary_.log-group-chevron]:rotate-180"
          >
            <summary className="list-none cursor-pointer select-none px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F6F2]/70 transition-colors">
              <span className="text-sm sm:text-[15px] font-bold text-[#102B46]">
                {group.title}
              </span>
              <ChevronDown
                className="log-group-chevron w-4 h-4 text-[#164B82] shrink-0 transition-transform duration-150"
                aria-hidden="true"
              />
            </summary>

            <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-[#102B46]/10 space-y-2 bg-[#F7F6F2]/45">
              {group.items.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <details
                    key={item.id}
                    className="rounded-lg border border-[#102B46]/12 bg-white overflow-hidden [&[open]>summary_.log-item-chevron]:rotate-180"
                  >
                    <summary className="list-none cursor-pointer select-none px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-[#F7F6F2]/60 transition-colors">
                      <span className="text-[13.5px] font-semibold text-[#102B46]">
                        {item.title}
                      </span>
                      <ChevronDown
                        className="log-item-chevron w-4 h-4 text-[#102B46]/60 shrink-0 transition-transform duration-150"
                        aria-hidden="true"
                      />
                    </summary>

                    <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#102B46]/10 space-y-3">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopyPrompt(item.id, item.content)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7F6F2] hover:bg-[#164B82] text-[#164B82] hover:text-white border border-[#102B46]/15 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Đã sao chép</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Sao chép</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="text-[13px] sm:text-[13.5px] text-[#102B46]/90 leading-relaxed whitespace-pre-line">
                        {item.content}
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </details>
        ))}
      </div>

      {/* Ghi chú cuối mục nhật ký */}
      <div className="mt-4 pt-3.5 border-t border-[#102B46]/12 text-xs text-[#102B46]/75 leading-relaxed space-y-1">
        <p className="font-medium text-[#102B46]/85">{AI_USAGE_LOG_META.noteLead}</p>
        <p>{AI_USAGE_LOG_META.noteBody}</p>
      </div>
    </div>
  );
};
