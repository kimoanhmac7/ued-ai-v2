import React from 'react';
import { DocumentCode, getDocumentByCode } from '../data/knowledgeRepository';

interface ChatMarkdownProps {
  content: string;
  onOpenCitation?: (docCode: DocumentCode, pageNumber: number) => void;
}

function parseCitationTarget(token: string): { docCode: DocumentCode; pageNumber: number } | null {
  const docMatch = /(TL0[123])/i.exec(token);
  if (!docMatch) return null;
  const docCode = docMatch[1].toUpperCase() as DocumentCode;

  const pageMatch = /(?:trang|tr\.?)\s*(\d{1,3})/i.exec(token);
  if (!pageMatch) return null;
  const pageNumber = Number(pageMatch[1]);
  if (!Number.isFinite(pageNumber) || pageNumber < 1) return null;

  const doc = getDocumentByCode(docCode);
  if (!doc || pageNumber > doc.pageCount) return null;

  return { docCode, pageNumber };
}

function renderInlineFormatting(
  text: string,
  onOpenCitation?: (docCode: DocumentCode, pageNumber: number) => void
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[TL0[123][^\]]*\])/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`b-${keyCounter++}`} className="font-bold text-[#102B46]">
          {renderInlineFormatting(token.slice(2, -2), onOpenCitation)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      nodes.push(
        <em key={`em-${keyCounter++}`} className="italic text-[#102B46]/90">
          {renderInlineFormatting(token.slice(1, -1), onOpenCitation)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`c-${keyCounter++}`}
          className="px-1.5 py-0.5 bg-[#F7F6F2] border border-[#102B46]/15 text-[12.5px] font-mono text-[#164B82]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[TL0')) {
      const target = parseCitationTarget(token);
      if (target && onOpenCitation) {
        nodes.push(
          <button
            key={`cit-${keyCounter++}`}
            type="button"
            onClick={() => onOpenCitation(target.docCode, target.pageNumber)}
            title={`Mở ${target.docCode} tại trang ${target.pageNumber} để kiểm chứng`}
            className="inline-flex items-center px-1.5 py-0.5 mx-0.5 bg-[#164B82]/10 hover:bg-[#164B82] border border-[#164B82]/35 text-[12px] font-bold text-[#164B82] hover:text-white transition-colors cursor-pointer align-baseline"
          >
            {token}
          </button>
        );
      } else {
        nodes.push(
          <span
            key={`cit-${keyCounter++}`}
            className="inline-block px-1.5 py-0.5 mx-0.5 bg-[#164B82]/10 border border-[#164B82]/30 text-[12px] font-bold text-[#164B82]"
          >
            {token}
          </span>
        );
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.includes('|');
}

function isSeparatorRow(line: string): boolean {
  const trimmed = line.trim();
  return /^\|[\s:|-]+\|$/.test(trimmed);
}

function splitTableCells(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim());
}

export const ChatMarkdown: React.FC<ChatMarkdownProps> = ({ content, onOpenCitation }) => {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Markdown table
    if (isTableRow(trimmed) && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) {
      const headers = splitTableCells(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitTableCells(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`tbl-${blockKey++}`}
          className="my-3 overflow-x-auto border border-[#102B46]/25 bg-white shadow-xs"
        >
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[#102B46] text-white">
                {headers.map((header, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2 font-bold border-r border-white/15 last:border-r-0"
                  >
                    {renderInlineFormatting(header, onOpenCitation)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#102B46]/12">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#F7F6F2]/75' : 'bg-white'}>
                  {headers.map((_, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2 align-top text-[#102B46]/92 border-r border-[#102B46]/10 last:border-r-0 leading-relaxed"
                    >
                      {renderInlineFormatting(row[cIdx] ?? '', onOpenCitation)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote (> ...)
    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${blockKey++}`}
          className="my-2.5 pl-3.5 pr-3 py-2 bg-[#F7F6F2] border-l-4 border-[#D9A62E] text-[13.5px] leading-relaxed text-[#102B46]/90 space-y-1"
        >
          {quoteLines.map((qLine, qIdx) =>
            qLine ? (
              <p key={qIdx}>{renderInlineFormatting(qLine, onOpenCitation)}</p>
            ) : null
          )}
        </blockquote>
      );
      continue;
    }

    // Headings (#, ##, ###, ####)
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];
      const cls =
        level <= 2
          ? 'mt-4 mb-2 text-[15.5px] font-extrabold text-[#164B82] border-b border-[#102B46]/15 pb-1'
          : 'mt-3 mb-1.5 text-[14px] font-extrabold text-[#102B46]';
      blocks.push(
        <h4 key={`h-${blockKey++}`} className={cls}>
          {renderInlineFormatting(headingText, onOpenCitation)}
        </h4>
      );
      i++;
      continue;
    }

    // Unordered lists (- or * or •), preserving 2-level indentation
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: Array<{ text: string; nested: boolean }> = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        const rawLine = lines[i];
        const leadingSpaces = rawLine.match(/^(\s*)/)?.[1].length ?? 0;
        items.push({
          text: rawLine.trim().replace(/^[-*•]\s+/, ''),
          nested: leadingSpaces >= 2,
        });
        i++;
      }
      blocks.push(
        <ul key={`ul-${blockKey++}`} className="my-2 space-y-1.5 pl-3">
          {items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2 text-[14px] leading-relaxed text-[#102B46]/92 ${
                item.nested ? 'pl-5' : ''
              }`}
            >
              <span
                className={`mt-2 shrink-0 ${
                  item.nested
                    ? 'w-1.5 h-1.5 rounded-full border border-[#164B82]'
                    : 'w-1.5 h-1.5 bg-[#D9A62E]'
                }`}
                aria-hidden="true"
              />
              <span>{renderInlineFormatting(item.text, onOpenCitation)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered lists (1. 2. ...)
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${blockKey++}`}
          className="my-2 space-y-1.5 list-decimal pl-5 text-[14px] leading-relaxed text-[#102B46]/92"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item, onOpenCitation)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${blockKey++}`} className="my-3 border-[#102B46]/15" />);
      i++;
      continue;
    }

    // Regular paragraph
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4})\s+/.test(lines[i].trim()) &&
      !/^>\s?/.test(lines[i].trim()) &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim()) &&
      !isTableRow(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    blocks.push(
      <p key={`p-${blockKey++}`} className="my-2 text-[14px] leading-relaxed text-[#102B46]/92">
        {renderInlineFormatting(paraLines.join(' '), onOpenCitation)}
      </p>
    );
  }

  return <div className="space-y-1">{blocks}</div>;
};
