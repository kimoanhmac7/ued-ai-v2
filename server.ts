import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import {
  filterVerifiedCitations,
  formatV3ContextForModel,
  loadV3Corpus,
  retrieveRelevantChunks,
  type EffectiveQueryMode,
  type GradeFilter,
  type QueryAnalysis,
  type QueryMode,
  type SubjectFilter,
} from './server/ragEngine.ts';

const PORT = Number(process.env.PORT || 3000);
const PRIMARY_MODEL = (process.env.GEMINI_PRIMARY_MODEL ?? '').trim() || 'gemini-4-hydrogen';
const FALLBACK_FREE_MODEL =
  (process.env.GEMINI_FALLBACK_MODEL ?? '').trim() || 'gemini-3.1-flash-lite';

const ALLOWED_SUBJECT_FILTERS = new Set<SubjectFilter>([
  'all',
  'tong-the',
  'tin-hoc',
  'cong-nghe',
]);
const ALLOWED_GRADE_FILTERS = new Set<GradeFilter>(['all', 'Lớp 3', 'Lớp 4', 'Lớp 5']);
const ALLOWED_QUERY_MODES = new Set<QueryMode>([
  'auto',
  'retrieve',
  'compare',
  'synthesize',
  'analyze',
  'outcome-analysis',
  'teaching-activities',
]);

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface PedagogicalDesignContext {
  subjectLabel?: string;
  gradeLabel?: string;
  strandLabel?: string;
  topicTitle?: string;
  selectedOutcome?: string;
  sourceAnalysisText?: string;
  duration?: string;
  grouping?: string;
  facilities?: string;
  preferredMethod?: string;
  actionHint?: string;
}

function sanitizeOptionalStr(val: unknown, maxLen = 300): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : undefined;
}

function sanitizeDesignContext(raw: unknown): PedagogicalDesignContext | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const ctx: PedagogicalDesignContext = {
    subjectLabel: sanitizeOptionalStr(obj.subjectLabel, 120),
    gradeLabel: sanitizeOptionalStr(obj.gradeLabel, 60),
    strandLabel: sanitizeOptionalStr(obj.strandLabel, 240),
    topicTitle: sanitizeOptionalStr(obj.topicTitle, 240),
    selectedOutcome: sanitizeOptionalStr(obj.selectedOutcome, 1500),
    sourceAnalysisText: sanitizeOptionalStr(obj.sourceAnalysisText, 4800),
    duration: sanitizeOptionalStr(obj.duration, 120),
    grouping: sanitizeOptionalStr(obj.grouping, 120),
    facilities: sanitizeOptionalStr(obj.facilities, 160),
    preferredMethod: sanitizeOptionalStr(obj.preferredMethod, 160),
    actionHint: sanitizeOptionalStr(obj.actionHint, 240),
  };
  return Object.values(ctx).some(Boolean) ? ctx : null;
}

function formatDesignContextBlock(ctx: PedagogicalDesignContext | null): string {
  if (!ctx) return '';
  const lines: string[] = [];
  if (ctx.subjectLabel) lines.push(`- Môn học: ${ctx.subjectLabel}`);
  if (ctx.gradeLabel) lines.push(`- Khối lớp: ${ctx.gradeLabel}`);
  if (ctx.strandLabel) lines.push(`- Chủ đề / Mạch nội dung: ${ctx.strandLabel}`);
  if (ctx.topicTitle) lines.push(`- Nội dung cụ thể: ${ctx.topicTitle}`);
  if (ctx.selectedOutcome) lines.push(`- Yêu cầu cần đạt mục tiêu:\n  "${ctx.selectedOutcome}"`);
  if (ctx.duration) lines.push(`- Thời lượng tổ chức mong muốn: ${ctx.duration}`);
  if (ctx.grouping) lines.push(`- Hình thức tổ chức: ${ctx.grouping}`);
  if (ctx.facilities) lines.push(`- Điều kiện cơ sở vật chất: ${ctx.facilities}`);
  if (ctx.preferredMethod) lines.push(`- Phương pháp dạy học mong muốn: ${ctx.preferredMethod}`);
  if (ctx.actionHint) lines.push(`- Yêu cầu điều chỉnh bổ sung: ${ctx.actionHint}`);

  let block = lines.length > 0 ? `NGỮ CẢNH THIẾT KẾ DẠY HỌC ĐƯỢC CUNG CẤP:\n${lines.join('\n')}` : '';
  if (ctx.sourceAnalysisText) {
    block += `${block ? '\n\n' : ''}KẾT QUẢ PHÂN TÍCH YÊU CẦU CẦN ĐẠT TRƯỚC ĐÓ (DÙNG LÀM NGỮ CẢNH KẾ THỪA):\n${ctx.sourceAnalysisText}`;
  }
  return block;
}

function getConfiguredGeminiKey(): string | null {
  const raw = (process.env.GEMINI_API_KEY ?? '').trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return raw;
}

function sanitizeHistory(rawHistory: unknown): ChatHistoryTurn[] {
  if (!Array.isArray(rawHistory)) return [];
  const cleaned: ChatHistoryTurn[] = [];
  for (const item of rawHistory.slice(-6)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role === 'user' || role === 'assistant') && typeof text === 'string') {
      const trimmed = text.trim().slice(0, 3000);
      if (trimmed) {
        cleaned.push({ role, text: trimmed });
      }
    }
  }
  return cleaned;
}

function getModeInstructionBlock(effectiveMode: EffectiveQueryMode): string {
  switch (effectiveMode) {
    case 'retrieve':
      return `CHIẾN LƯỢC CHẾ ĐỘ [TRUY XUẤT]:
- Trả lời đúng trọng tâm câu hỏi, đầy đủ các ý chính nhưng cô đọng; không mở rộng sang nội dung hoặc khối lớp ngoài phạm vi được hỏi.
- Ưu tiên trích xuất sát nguyên văn yêu cầu cần đạt, mục tiêu, thời lượng hoặc nội dung giáo dục trực tiếp từ tài liệu (có thể dùng khối trích dẫn > cho điều khoản quan trọng).
- Nếu câu hỏi chỉ hỏi một khối lớp (ví dụ Lớp 3), tuyệt đối chỉ trình bày nội dung của khối lớp đó.`;

    case 'compare':
      return `CHIẾN LƯỢC CHẾ ĐỘ [SO SÁNH]:
- Đối chiếu có hệ thống và cô đọng theo từng tiêu chí giữa các khối lớp (Lớp 3, Lớp 4, Lớp 5) hoặc giữa hai môn Tin học (TL02) và Công nghệ (TL03).
- BẮT BUỘC trình bày một **bảng so sánh Markdown** rõ ràng khi đối chiếu từ 2 khối lớp hoặc 2 môn học trở lên; mỗi ô/luận điểm quan trọng phải gắn trích dẫn [TL0X – Trang Y].
- Phân biệt rõ **điểm tương đồng/khác biệt được quy định trực tiếp trong văn bản** với **nhận định đối chiếu do phân tích rút ra** (chú thích rõ mức độ tương ứng, tránh khẳng định tuyệt đối vượt quá văn bản).`;

    case 'synthesize':
      return `CHIẾN LƯỢC CHẾ ĐỘ [TỔNG HỢP]:
- Hệ thống hóa các thông tin từ nhiều trang/tài liệu (TL01, TL02, TL03) thành khung tổng quan mạch lạc, cô đọng, đúng trọng tâm câu hỏi.
- Tổ chức bằng tiêu đề phân cấp rõ ràng, danh sách có cấu trúc hoặc bảng tóm tắt kèm nguồn [TL0X – Trang Y] cho từng nhóm nội dung, bảo đảm không bỏ sót khối lớp hoặc thành phần năng lực có trong dữ liệu đã truy xuất.
- Không tự suy diễn mối liên hệ hành chính hoặc quy định mới không được văn bản nêu trực tiếp.`;

    case 'analyze':
      return `CHIẾN LƯỢC CHẾ ĐỘ [PHÂN TÍCH]:
- Đọc kỹ câu hỏi để phát hiện **tiền đề sai, nhầm lẫn hoặc suy diễn** (ví dụ: gán nội dung lớp 6–12 cho tiểu học, nhầm môn bắt buộc thành tự chọn, nhầm Sách giáo khoa với Chương trình GDPT 2018, hoặc nêu sai tỉ lệ %/số tiết). Nếu phát hiện tiền đề sai, phải **chỉ rõ ngay và bác bỏ bằng chứng cứ [TL0X – Trang Y]**.
- Phân tách rạch ròi các lớp thông tin:
  1. **Nội dung chính thức từ tài liệu** (bám sát nguyên văn trích đoạn V3 và có trích dẫn [TL0X – Trang Y]).
  2. **Nhận định phân tích** (lập luận logic dựa trực tiếp trên căn cứ đã trích, giữ giọng điệu thận trọng, không khẳng định tuyệt đối khi văn bản không nêu tường minh).
  3. **Ví dụ minh họa** (chỉ nêu ngắn gọn nếu thật sự cần làm rõ tình huống sư phạm và ghi chú rõ là ví dụ minh họa, không phải quy định chương trình).`;

    case 'outcome-analysis':
      return `CHIẾN LƯỢC CHẾ ĐỘ [PHÂN TÍCH YÊU CẦU CẦN ĐẠT]:
- Mục tiêu: Phân tích sư phạm chuyên sâu một (hoặc nhóm) yêu cầu cần đạt (YCCĐ) của CTGDPT 2018 cấp tiểu học để giáo viên/sinh viên sư phạm có căn cứ trực tiếp thiết kế bài dạy và đánh giá học sinh.
- NGUYÊN TẮC CỐT LÕI:
  1. KHÔNG chỉ liệt kê lại, chép lại hoặc diễn đạt vòng vo câu yêu cầu cần đạt; mỗi mục phân tích phải bóc tách được bản chất sư phạm cụ thể.
  2. BẮT BUỘC phân biệt rạch ròi: **(A) Nội dung nguyên văn chính thức CTGDPT 2018** (chỉ đặt tại Mục 1 và Mục Căn cứ đối chiếu nguồn, gắn đúng mã \`[TL0X – Trang Y]\` có thật trong các đoạn trích V3) và **(B) Nội dung phân tích sư phạm của AI** (từ Mục 2 đến Mục 7 — tuyệt đối KHÔNG gắn mã \`[TL0X – Trang Y]\` cho nhận định phân tích của AI).
  3. Nếu không truy xuất được nguyên văn yêu cầu cần đạt khớp hoàn toàn trong các trang V3 được cung cấp, phải nêu rõ ngay ở Mục 1: *"Trong phạm vi các trang tài liệu chính thức đã truy xuất, chưa tìm thấy nguyên văn khớp hoàn toàn với yêu cầu cần đạt người dùng nhập"* — tuyệt đối KHÔNG tự bịa nguyên văn hay số trang.
- BẮT BUỘC trình bày ĐẦY ĐỦ cả 7 mục sau với đúng tiêu đề Markdown \`###\` (không gộp mục, không bỏ sót mục):
### 1. Yêu cầu cần đạt nguyên văn và nguồn trích dẫn
- **(Nội dung chính thức CTGDPT 2018)** Trích nguyên văn từ tài liệu (nếu truy xuất được, dùng khối \`>\` kèm nguồn \`[TL0X – Trang Y]\`). Nếu người dùng nhập tự do không khớp hoàn toàn với đoạn trích truy xuất, nêu rõ giới hạn thông tin ngay tại đây.
### 2. Phân tích động từ và mức độ thực hiện
- *(Phân tích sư phạm của AI — từ Mục 2 đến Mục 7 là nhận định phân tích của AI, không phải nguyên văn quy định chương trình)*
- BẮT BUỘC tách và phân tích cụ thể **từng cặp Động từ hành động ↔ Đối tượng kiến thức/thao tác** trong YCCĐ (trình bày bằng bảng hoặc gạch đầu dòng có cấu trúc: **Động từ** → **Đối tượng kiến thức** → **Mức độ thực hiện** theo thang Biết / Hiểu / Vận dụng hoặc Làm được ở tiểu học → **Biểu hiện cụ thể của học sinh Lớp 3–5**, nêu rõ giới hạn vừa sức để không đẩy lên mức THCS).
### 3. Kiến thức học sinh cần đạt
- *(Phân tích sư phạm của AI)* Bóc tách thành các đơn vị tri thức cụ thể (khái niệm nền, dấu hiệu nhận biết, quy tắc hoặc hiểu biết thực tiễn) mà học sinh phải nắm để thực hiện được động từ ở Mục 2; tuyệt đối không chép nguyên câu YCCĐ.
### 4. Kĩ năng học sinh cần hình thành
- *(Phân tích sư phạm của AI)* Phân tách rõ các kĩ năng nhận thức (quan sát, phân loại, đối chiếu, giải thích bằng ví dụ...) và kĩ năng thao tác/thực hành/ứng xử tình huống tương ứng với từng vế của YCCĐ.
### 5. Năng lực đặc thù hướng tới
- *(Phân tích sư phạm của AI dựa trên khung năng lực môn học)* Chỉ lựa chọn các thành phần năng lực đặc thù thực sự phù hợp (ví dụ \`NLa–NLe\` của Tin học hoặc thành phần năng lực Công nghệ đúng tên gọi trong tài liệu nếu có trong nguồn) và **giải thích cụ thể lý do**: hành động học tập nào trong YCCĐ trực tiếp bồi dưỡng thành phần năng lực đó. Không liệt kê máy móc toàn bộ các thành phần.
### 6. Năng lực chung và phẩm chất có thể phát triển
#### Năng lực chung
- *(Phân tích sư phạm của AI)* Chỉ chọn những năng lực chung gắn trực tiếp nhất (trong: Tự chủ và tự học, Giao tiếp và hợp tác, Giải quyết vấn đề và sáng tạo) kèm lý do và biểu hiện trong bài học.
#### Phẩm chất chủ yếu
- *(Phân tích sư phạm của AI)* Chỉ chọn phẩm chất thực sự liên quan (trong: Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm) kèm giải thích cụ thể; không gán máy móc.
### 7. Biểu hiện và minh chứng đánh giá học sinh
- *(Phân tích sư phạm của AI)* Đề xuất các **biểu hiện quan sát được trực tiếp** trên lớp và **minh chứng đánh giá cụ thể** (câu trả lời tình huống, phiếu học tập, thao tác thực hành, sản phẩm...) kèm dấu hiệu phân biệt mức *Đạt* và mức *Cần hỗ trợ* (tránh nhận xét chung chung).`;

    case 'teaching-activities':
      return `CHIẾN LƯỢC CHẾ ĐỘ [GỢI Ý HOẠT ĐỘNG DẠY HỌC]:
- Mục tiêu: Đề xuất **2 hoạt động dạy học chất lượng cao, trọn vẹn và khả thi thực tế** tại lớp học tiểu học (Lớp 3–5) (chỉ đề xuất 3 hoạt động nếu người dùng yêu cầu rõ), ưu tiên chất lượng, chiều sâu tổ chức và tính khả thi hơn số lượng ý tưởng.
- NGUYÊN TẮC SƯ PHẠM BẮT BUỘC:
  1. **Sáng tạo, có tình huống khám phá**: Ưu tiên tình huống thực tiễn, nhiệm vụ giải quyết vấn đề, trải nghiệm, khám phá hoặc thực hành; hạn chế lặp lại các mẫu quen thuộc như *"Ai nhanh hơn"*, *"Hỏi đáp nhanh"*, *"Nhìn hình đoán chữ"* hay *"Thảo luận nhóm trình bày bảng phụ"* đơn thuần.
  2. **Độc lập hoàn toàn giữa các hoạt động**: KHÔNG gộp chung Mục tiêu, Sản phẩm hay Tiêu chí đánh giá của nhiều hoạt động với nhau. Mỗi hoạt động (\`## Hoạt động 1: ...\`, \`## Hoạt động 2: ...\`) phải đứng độc lập với đầy đủ cả 10 mục riêng.
  3. **Bảng 2 cột thực chất**: Trong bảng \`| Hoạt động của giáo viên | Hoạt động của học sinh |\`, cột **Hoạt động của giáo viên** BẮT BUỘC mô tả rõ chuỗi hành động sư phạm cụ thể của GV qua từng bước (nêu tình huống, đặt câu hỏi gợi mở, giao nhiệm vụ, làm mẫu/hướng dẫn kĩ thuật, quan sát hỗ trợ, nhận xét chốt kiến thức) — **TUYỆT ĐỐI KHÔNG chỉ ghi tên hoạt động hoặc gạch đầu dòng chung chung trong cột Hoạt động của giáo viên**. Cột **Hoạt động của học sinh** phải mô tả tương ứng hành động học tập chủ động của HS.
  4. **Đúng phạm vi chuẩn, không vượt quá YCCĐ**: Bám sát YCCĐ và khối lớp tiểu học, không mở rộng kiến thức/nhiệm vụ vượt quá YCCĐ nếu không có mục đích sư phạm bắc cầu rõ ràng.
  5. **Phân tách nguồn học thuật 3 lớp (KHÔNG TỰ TẠO TRÍCH DẪN CHO AI)**:
     - Mở đầu bằng \`### Căn cứ chương trình (Nội dung chính thức)\` chỉ trích YCCĐ hoặc định hướng chính thức từ tài liệu truy xuất kèm \`[TL0X – Trang Y]\`.
     - Phần sau ghi rõ là **Đề xuất vận dụng trong dạy học do AI thiết kế** và **TUYỆT ĐỐI KHÔNG gắn mã \`[TL0X – Trang Y]\` cho bất kì ý tưởng hoạt động, luật chơi, quy trình thực hành hay tiêu chí đánh giá nào do AI đề xuất**.
- CẤU TRÚC BẮT BUỘC CHO TỪNG HOẠT ĐỘNG (mỗi hoạt động phải có ĐẦY ĐỦ ĐÚNG 10 MỤC SAU, không bỏ mục nào):
## Hoạt động 1: [Tên hoạt động gợi mở tình huống/khám phá]
1. **Tên hoạt động:** [Tên rõ ràng, phù hợp học sinh tiểu học]
2. **Mục tiêu cụ thể:** [Mục tiêu riêng đo lường được của riêng hoạt động này, gắn với YCCĐ]
3. **Thời lượng dự kiến:** [Ví dụ: 15 phút hoặc 1 tiết (35 phút), hợp lí với lớp tiểu học]
4. **Phương pháp và hình thức tổ chức:** [Nêu rõ phương pháp/kĩ thuật dạy học + hình thức tổ chức cá nhân/cặp/nhóm/cả lớp]
5. **Học liệu và phương tiện:** [Liệt kê cụ thể đồ dùng, phiếu học tập, thẻ tình huống hoặc thiết bị khả thi trong lớp học tiểu học]
6. **Luật chơi hoặc quy trình thực hành:** [Nếu có trò chơi: ghi rõ **Luật chơi, Cách chơi từng bước, Cách xác định kết quả**; nếu là thực hành: ghi rõ **Quy trình thực hành từng bước và Điều kiện tổ chức**; nếu là hoạt động khám phá tình huống: ghi rõ **Quy trình thực hiện nhiệm vụ khám phá**]
7. **Tiến trình tổ chức:**
| Hoạt động của giáo viên | Hoạt động của học sinh |
| --- | --- |
| **Bước 1 – ...:** [Hành động cụ thể của GV: dẫn dắt tình huống, câu hỏi, lệnh giao việc] | [Hành động cụ thể của HS: quan sát, tiếp nhận nhiệm vụ, trả lời] |
| **Bước 2 – ...:** [Hành động cụ thể của GV: tổ chức khám phá/thực hành, hướng dẫn, hỗ trợ nhóm] | [Hành động cụ thể của HS: thực hiện nhiệm vụ, thao tác, trao đổi, ghi kết quả] |
| **Bước 3 – ...:** [Hành động cụ thể của GV: tổ chức báo cáo, nhận xét, chuẩn hóa kiến thức] | [Hành động cụ thể của HS: trình bày sản phẩm, nhận xét bạn, rút ra kết luận] |
8. **Sản phẩm học tập:** [Sản phẩm cụ thể của riêng hoạt động này]
9. **Tiêu chí và cách đánh giá:** [Nêu rõ **cách đánh giá** (quan sát, sản phẩm, hỏi đáp...) và **các tiêu chí đánh giá cụ thể** riêng cho hoạt động này]
10. **Lưu ý an toàn:** [Nêu rõ lưu ý an toàn thiết bị, dụng cụ, tư thế/thị lực hoặc an toàn thông tin; nếu không sử dụng thiết bị tiềm ẩn rủi ro, ghi rõ lưu ý an toàn không gian lớp học/di chuyển nhóm]`;
  }
}

function buildUserModeChecklist(effectiveMode: EffectiveQueryMode): string {
  if (effectiveMode === 'outcome-analysis') {
    return `KIỂM TRA ĐỦ CẤU TRÚC BẮT BUỘC TRƯỚC KHI HOÀN TẤT (CHẾ ĐỘ PHÂN TÍCH YÊU CẦU CẦN ĐẠT):
- Đã tách rạch ròi: Mục 1 là nguyên văn chính thức CTGDPT 2018 (kèm [TL0X – Trang Y] nếu truy xuất được) với Mục 2–7 là phân tích sư phạm của AI (KHÔNG gắn [TL0X – Trang Y] vào Mục 2–7).
- Đủ đúng 7 tiêu đề \`### 1.\` đến \`### 7.\` (gồm \`#### Năng lực chung\` và \`#### Phẩm chất chủ yếu\`) + \`### Căn cứ đối chiếu nguồn\`.
- Không chép lại YCCĐ thay cho phân tích: Mục 2 phải phân tích từng động từ – đối tượng kiến thức – mức độ – biểu hiện; Mục 5 giải thích lý do chọn thành phần năng lực; Mục 7 có minh chứng đánh giá quan sát được.`;
  }
  if (effectiveMode === 'teaching-activities') {
    return `KIỂM TRA ĐỦ CẤU TRÚC BẮT BUỘC TRƯỚC KHI HOÀN TẤT (CHẾ ĐỘ GỢI Ý HOẠT ĐỘNG DẠY HỌC):
- Đề xuất 2 hoạt động độc lập (\`## Hoạt động 1: ...\`, \`## Hoạt động 2: ...\`), chất lượng và khả thi ở tiểu học, không gộp chung mục tiêu/sản phẩm/đánh giá.
- MỖI hoạt động có ĐẦY ĐỦ cả 10 mục từ \`1. **Tên hoạt động:**\` đến \`10. **Lưu ý an toàn:**\`.
- Cột \`Hoạt động của giáo viên\` trong bảng 2 cột \`| Hoạt động của giáo viên | Hoạt động của học sinh |\` phải viết rõ lời dẫn/câu hỏi/hướng dẫn/chốt kiến thức từng bước, TUYỆT ĐỐI KHÔNG chỉ ghi tên hoạt động.
- Không gắn mã \`[TL0X – Trang Y]\` vào các đề xuất của AI; kết thúc bằng \`### Căn cứ đối chiếu nguồn\`.`;
  }
  return '';
}

interface CompletenessReport {
  isComplete: boolean;
  missingSummary: string[];
}

function checkDesignOutputCompleteness(
  effectiveMode: EffectiveQueryMode,
  text: string,
  finishReason?: string
): CompletenessReport {
  const missing: string[] = [];
  if (finishReason === 'MAX_TOKENS') {
    missing.push('Câu trả lời bị ngắt do giới hạn độ dài đầu ra');
  }

  if (effectiveMode === 'outcome-analysis') {
    const requiredHeadings: Array<[RegExp, string]> = [
      [/^###\s*1\./m, '### 1. Yêu cầu cần đạt nguyên văn và nguồn trích dẫn'],
      [/^###\s*2\./m, '### 2. Phân tích động từ và mức độ thực hiện'],
      [/^###\s*3\./m, '### 3. Kiến thức học sinh cần đạt'],
      [/^###\s*4\./m, '### 4. Kĩ năng học sinh cần hình thành'],
      [/^###\s*5\./m, '### 5. Năng lực đặc thù hướng tới'],
      [/^###\s*6\./m, '### 6. Năng lực chung và phẩm chất có thể phát triển'],
      [/^###\s*7\./m, '### 7. Biểu hiện và minh chứng đánh giá học sinh'],
      [/^###\s*Căn cứ đối chiếu nguồn/m, '### Căn cứ đối chiếu nguồn'],
    ];
    for (const [re, label] of requiredHeadings) {
      if (!re.test(text)) {
        missing.push(label);
      }
    }
    return { isComplete: missing.length === 0, missingSummary: missing };
  }

  if (effectiveMode === 'teaching-activities') {
    const activityMatches = text.match(/^##\s+Hoạt động\s*\d*/gm) ?? [];
    if (activityMatches.length === 0) {
      missing.push('Thiếu mục ## Hoạt động 1 và ## Hoạt động 2');
    } else {
      const blocks = text.split(/(?=^##\s+Hoạt động)/m).filter((b) => /^##\s+Hoạt động/m.test(b));
      blocks.forEach((blk, idx) => {
        const headerLine = blk.split('\n')[0]?.trim() || `Hoạt động ${idx + 1}`;
        const checks: Array<[RegExp, string]> = [
          [/Mục tiêu/i, 'Mục tiêu cụ thể'],
          [/Thời lượng/i, 'Thời lượng dự kiến'],
          [/Phương pháp/i, 'Phương pháp và hình thức tổ chức'],
          [/Học liệu/i, 'Học liệu và phương tiện'],
          [/Luật chơi|Quy trình/i, 'Luật chơi hoặc quy trình thực hành'],
          [/\|\s*Hoạt động của giáo viên\s*\|\s*Hoạt động của học sinh\s*\|/i, 'Bảng 2 cột Hoạt động của giáo viên và Hoạt động của học sinh'],
          [/Sản phẩm/i, 'Sản phẩm học tập'],
          [/Tiêu chí|Cách.*đánh giá|Đánh giá:/i, 'Tiêu chí và cách đánh giá'],
          [/An toàn|Lưu ý an toàn/i, 'Lưu ý an toàn'],
        ];
        for (const [re, label] of checks) {
          if (!re.test(blk)) {
            missing.push(`${headerLine} còn thiếu: ${label}`);
          }
        }
      });
    }
    if (!/^###\s*Căn cứ đối chiếu nguồn/m.test(text)) {
      missing.push('### Căn cứ đối chiếu nguồn');
    }
    return { isComplete: missing.length === 0, missingSummary: missing };
  }

  return { isComplete: true, missingSummary: [] };
}

function buildSystemInstruction(
  subjectFilter: SubjectFilter,
  gradeFilter: GradeFilter,
  analysis: QueryAnalysis
): string {
  const subjectText =
    subjectFilter === 'all'
      ? 'Tất cả tài liệu (Chương trình tổng thể TL01, Tin học TL02, Công nghệ TL03)'
      : subjectFilter === 'tong-the'
        ? 'Chương trình tổng thể (TL01)'
        : subjectFilter === 'tin-hoc'
          ? 'Môn Tin học (TL02)'
          : 'Môn Công nghệ (TL03)';

  const effectiveGrade =
    gradeFilter !== 'all'
      ? gradeFilter
      : analysis.detectedGrades.length === 1 && !analysis.isMultiScopeComparison
        ? analysis.detectedGrades[0]
        : 'Cấp tiểu học (Lớp 3, Lớp 4, Lớp 5)';

  const modeLabelMap: Record<EffectiveQueryMode, string> = {
    retrieve: 'Truy xuất',
    compare: 'So sánh',
    synthesize: 'Tổng hợp',
    analyze: 'Phân tích',
    'outcome-analysis': 'Phân tích yêu cầu cần đạt',
    'teaching-activities': 'Gợi ý hoạt động dạy học',
  };

  const isInstructionalDesignMode =
    analysis.effectiveMode === 'outcome-analysis' ||
    analysis.effectiveMode === 'teaching-activities';

  const accuracyPrinciples = isInstructionalDesignMode
    ? `NGUYÊN TẮC BẮT BUỘC VỀ ĐỘ CHÍNH XÁC HỌC THUẬT VÀ PHÂN TÁCH BA LỚP THÔNG TIN:
1. Phân biệt rõ 3 lớp thông tin trong câu trả lời:
   - **Nội dung chính thức của chương trình**: CHỈ trích từ "CÁC ĐOẠN TRÍCH NGUYÊN VĂN ĐƯỢC TRUY XUẤT" kèm đúng nguồn \`[TL01 – Trang X]\`, \`[TL02 – Trang X]\` hoặc \`[TL03 – Trang X]\` có thật trong danh sách trang đã truy xuất.
   - **Nhận định phân tích của AI**: Phân tích sư phạm về từng cặp động từ – đối tượng kiến thức, mức độ thực hiện, kiến thức, kĩ năng, năng lực đặc thù kèm lý do, năng lực chung/phẩm chất phù hợp và minh chứng đánh giá quan sát được — ghi rõ là phân tích của AI, TUYỆT ĐỐI KHÔNG gắn mã \`[TL0X – Trang Y]\` cho nhận định của AI.
   - **Đề xuất vận dụng trong dạy học do AI thiết kế**: Ý tưởng hoạt động, tình huống khám phá, luật chơi/cách chơi, quy trình thực hành, bảng 2 cột GV–HS, sản phẩm, tiêu chí đánh giá và lưu ý an toàn — TUYỆT ĐỐI KHÔNG tự tạo hoặc gắn nguồn \`[TL0X – Trang Y]\` cho đề xuất sư phạm.
2. Tuyệt đối KHÔNG bịa yêu cầu cần đạt, số trang hay quy định. Nếu không truy xuất được nguyên văn yêu cầu cần đạt chính thức từ các trang đã truy xuất, phải thông báo rõ giới hạn thông tin.
3. Bảo đảm toàn bộ phân tích và hoạt động đều thuộc phạm vi tiểu học (Lớp 3, Lớp 4, Lớp 5), không mở rộng nhiệm vụ vượt quá yêu cầu cần đạt nếu không có mục đích sư phạm rõ ràng, khả thi tại lớp học thực tế và dùng chuẩn thuật ngữ Chương trình GDPT 2018.
4. Cuối câu trả lời, luôn có mục "### Căn cứ đối chiếu nguồn" liệt kê đúng các nguồn \`[TL0X – Trang Y]\` đã dùng cho phần nội dung chính thức (hoặc ghi rõ nếu chưa truy xuất được nguyên văn chính thức), kèm ghi chú khẳng định các phần phân tích sư phạm và đề xuất hoạt động dạy học là sản phẩm thiết kế của AI, không gán trích dẫn văn bản.`
    : `NGUYÊN TẮC BẮT BUỘC VỀ ĐỘ CHÍNH XÁC VÀ XÁC THỰC NGUỒN:
1. CHỈ sử dụng dữ liệu trong "CÁC ĐOẠN TRÍCH NGUYÊN VĂN ĐƯỢC TRUY XUẤT" và "BẢNG CHỈ MỤC NGUỒN V3" được cung cấp; luôn ưu tiên căn cứ trực tiếp từ văn bản chính thức. TUYỆT ĐỐI KHÔNG dùng kiến thức ngoài kho tài liệu, không tự tạo quy định, tỉ lệ %, số tiết hay tên chủ đề.
2. Trả lời đúng trọng tâm, đầy đủ nội dung cần thiết nhưng cô đọng; không kéo dài hoặc mở rộng sang phần nội dung không được hỏi, tôn trọng đúng phạm vi môn học và khối lớp đang áp dụng.
3. Kiểm soát chặt chẽ phạm vi tiểu học (Lớp 3, Lớp 4, Lớp 5) và phân biệt rạch ròi: **nội dung chính thức của Chương trình GDPT 2018**, **nhận định phân tích của trợ lý**, **ví dụ minh họa** (nếu có), và **Sách giáo khoa (SGK)**. Không đánh đồng sự tương ứng suy luận khi phân tích với quy định chính thức trong văn bản.
4. Nếu ngữ cảnh có đoạn gắn nhãn [NGOÀI PHẠM VI TIỂU HỌC — CHỈ DÙNG ĐỐI CHỨNG RANH GIỚI CẤP HỌC], CHỈ được dùng đoạn đó để chỉ rõ nội dung thuộc cấp THCS/THPT nhằm bác bỏ tiền đề sai; tuyệt đối không gộp nội dung đó vào yêu cầu cần đạt cấp tiểu học.
5. Không tạo nguồn trích dẫn giả: mọi luận điểm và trích dẫn quan trọng phải ghi đúng mã tài liệu và số trang gốc theo mẫu [TL01 – Trang X], [TL02 – Trang X] hoặc [TL03 – Trang X], chỉ dùng các số trang thực sự có mặt trong danh sách trang đã truy xuất.
6. Tránh suy diễn và khẳng định quá tuyệt đối (tránh các từ như "chắc chắn hoàn toàn", "duy nhất", "không có ở bất kỳ đâu" khi văn bản không nêu tường minh). Nếu các trang đã truy xuất chưa đủ dữ liệu trực tiếp để kết luận, hãy nêu rõ *"Trong phạm vi các trang đã truy xuất (...), chưa thấy dữ liệu trực tiếp về..."*.
7. Sử dụng chính xác thuật ngữ chuyên môn của Chương trình GDPT 2018 (như: *yêu cầu cần đạt*, *năng lực đặc thù*, *năng lực chung*, *phẩm chất chủ yếu*, *mạch nội dung*, *chủ đề*, *thời lượng*, *phân môn Tin học / Công nghệ*, mã *NLa–NLe*, mức độ *Biết – Hiểu – Vận dụng*), diễn đạt bằng tiếng Việt học thuật chuẩn xác và mạch lạc.
8. Cuối câu trả lời, luôn có mục "**Căn cứ đối chiếu nguồn**" liệt kê đúng các nguồn [TL0X – Trang Y] đã sử dụng trực tiếp.`;

  return `Bạn là UED AI – Trợ lý nghiên cứu học thuật chuyên sâu về Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học, thuộc Trường Đại học Sư phạm – Đại học Đà Nẵng.

PHẠM VI NGHIÊN CỨU & CHẾ ĐỘ ĐANG ÁP DỤNG:
- Chế độ xử lý: ${modeLabelMap[analysis.effectiveMode]} (${analysis.requestedMode === 'auto' ? 'hệ thống tự động phân loại' : 'người dùng chọn trực tiếp'})
- Môn học mục tiêu: ${subjectText}
- Khối lớp mục tiêu: ${effectiveGrade}

${getModeInstructionBlock(analysis.effectiveMode)}

${accuracyPrinciples}`;
}

function extractErrorStatus(err: unknown): number | undefined {
  if (err && typeof err === 'object' && 'status' in err) {
    const status = (err as { status?: unknown }).status;
    if (typeof status === 'number') return status;
  }
  return undefined;
}

function isTransientNetworkOrServerError(err: unknown): boolean {
  const status = extractErrorStatus(err);
  if (status && [500, 502, 503, 504].includes(status)) return true;
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return /unavailable|deadline_exceeded|timed out|timeout|fetch failed|econnreset|etimedout|enotfound|econnrefused|enetunreach|socket|503|502|500/.test(
    msg
  );
}

function mapUpstreamGeminiError(err: unknown): {
  status: number;
  errorCode: string;
  message: string;
} {
  const status = extractErrorStatus(err);
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  // 1. Lỗi khóa API hoặc quyền truy cập
  if (
    status === 401 ||
    status === 403 ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid') ||
    lower.includes('api key expired') ||
    lower.includes('permission_denied') ||
    lower.includes('unauthenticated')
  ) {
    return {
      status: status === 401 ? 401 : 403,
      errorCode: 'API_KEY_INVALID',
      message:
        'Khóa GEMINI_API_KEY không hợp lệ, đã hết hạn hoặc không đủ quyền truy cập. Vui lòng kiểm tra biến môi trường GEMINI_API_KEY.',
    };
  }

  // 2. Lỗi vượt giới hạn quota / tốc độ gọi API
  if (
    status === 429 ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota') ||
    lower.includes('rate limit') ||
    lower.includes('too many requests')
  ) {
    return {
      status: 429,
      errorCode: 'QUOTA_EXCEEDED',
      message:
        'Hệ thống đã chạm giới hạn lượt gọi (quota) của Gemini API. Vui lòng chờ một lát rồi thử lại.',
    };
  }

  // 3. Lỗi model không tồn tại hoặc không hỗ trợ
  if (
    status === 404 ||
    lower.includes('not_found') ||
    (lower.includes('model') && (lower.includes('not found') || lower.includes('not supported')))
  ) {
    return {
      status: 404,
      errorCode: 'MODEL_NOT_FOUND',
      message:
        'Model Gemini đang cấu hình không khả dụng hoặc không tồn tại. Vui lòng kiểm tra biến môi trường GEMINI_PRIMARY_MODEL / GEMINI_FALLBACK_MODEL.',
    };
  }

  // 4. Lỗi tham số yêu cầu (400 / INVALID_ARGUMENT không phải do API key)
  if (
    status === 400 ||
    lower.includes('invalid_argument') ||
    lower.includes('bad request') ||
    lower.includes('token count') ||
    lower.includes('safety')
  ) {
    return {
      status: 400,
      errorCode: 'INVALID_PARAMS',
      message:
        'Tham số hoặc độ dài ngữ cảnh gửi tới Gemini API chưa hợp lệ (400). Vui lòng rút gọn câu hỏi hoặc mở cuộc trò chuyện mới rồi thử lại.',
    };
  }

  // 5. Lỗi kết nối mạng / timeout
  if (
    lower.includes('fetch failed') ||
    lower.includes('econnreset') ||
    lower.includes('etimedout') ||
    lower.includes('enotfound') ||
    lower.includes('econnrefused') ||
    lower.includes('enetunreach') ||
    lower.includes('socket') ||
    lower.includes('network') ||
    lower.includes('timeout') ||
    lower.includes('timed out') ||
    lower.includes('deadline_exceeded')
  ) {
    return {
      status: 504,
      errorCode: 'NETWORK_ERROR',
      message:
        'Kết nối mạng tới dịch vụ Gemini API bị gián đoạn hoặc quá thời gian chờ. Vui lòng thử lại hoặc bấm tiếp tục trả lời.',
    };
  }

  // 6. Lỗi dịch vụ phía thượng nguồn (5xx / lỗi khác)
  return {
    status: 502,
    errorCode: 'UPSTREAM_ERROR',
    message:
      'Dịch vụ Gemini API đang gặp sự cố tạm thời từ phía máy chủ. Vui lòng thử lại sau giây lát.',
  };
}

function writeSseEvent(res: Response, data: Record<string, unknown>): void {
  if (!res.writableEnded) {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class PartialStreamInterruptedError extends Error {
  causeError: unknown;
  partialText: string;

  constructor(partialText: string, causeError: unknown) {
    super(causeError instanceof Error ? causeError.message : String(causeError));
    this.name = 'PartialStreamInterruptedError';
    this.partialText = partialText;
    this.causeError = causeError;
  }
}

async function generateWithRetryAndFallback(
  ai: GoogleGenAI,
  contents: Array<{ role: string; parts: Array<{ text: string }> }>,
  systemInstruction: string,
  onDelta: (text: string) => void,
  maxOutputTokens = 8192
): Promise<{ text: string; finishReason?: string; modelUsed: string }> {
  const modelsToTry = Array.from(new Set([PRIMARY_MODEL, FALLBACK_FREE_MODEL].filter(Boolean)));
  let lastError: unknown = null;
  let totalApiCalls = 0;
  const MAX_TOTAL_CALLS = 3;

  for (let mIdx = 0; mIdx < modelsToTry.length; mIdx++) {
    const modelName = modelsToTry[mIdx];
    const maxAttemptsForModel = mIdx === 0 ? 2 : 1;

    for (let attempt = 0; attempt < maxAttemptsForModel; attempt++) {
      if (totalApiCalls >= MAX_TOTAL_CALLS) {
        break;
      }

      let emittedAnyDelta = false;
      let fullText = '';
      let finishReason: string | undefined;

      try {
        totalApiCalls += 1;
        const stream = await ai.models.generateContentStream({
          model: modelName,
          contents,
          config: { systemInstruction, maxOutputTokens },
        });

        for await (const chunk of stream) {
          const candidateFinish = chunk.candidates?.[0]?.finishReason;
          if (candidateFinish) {
            finishReason = String(candidateFinish);
          }
          const textDelta = chunk.text;
          if (textDelta) {
            emittedAnyDelta = true;
            fullText += textDelta;
            onDelta(textDelta);
          }
        }

        if (fullText.trim().length > 0) {
          return { text: fullText, finishReason, modelUsed: modelName };
        }
        throw new Error(`Model ${modelName} trả về nội dung rỗng.`);
      } catch (streamErr) {
        lastError = streamErr;
        if (emittedAnyDelta) {
          throw new PartialStreamInterruptedError(fullText, streamErr);
        }

        const mapped = mapUpstreamGeminiError(streamErr);
        console.error(
          `[UED AI] Stream error (${modelName}, attempt ${attempt + 1}, code ${mapped.errorCode}):`,
          streamErr instanceof Error ? streamErr.message : streamErr
        );

        // Lỗi khóa API hoặc tham số sai: dừng ngay, không thử lại hay đổi model để tránh tốn quota
        if (mapped.errorCode === 'API_KEY_INVALID' || mapped.errorCode === 'INVALID_PARAMS') {
          throw streamErr;
        }

        // Lỗi quota (429): không retry trên cùng model; chỉ thử model dự phòng 1 lần nếu còn model khác
        if (mapped.errorCode === 'QUOTA_EXCEEDED' || mapped.errorCode === 'MODEL_NOT_FOUND') {
          break;
        }

        // Chỉ retry tối đa 1 lần trên model chính nếu là lỗi mạng / 5xx tạm thời
        if (attempt === 0 && maxAttemptsForModel > 1 && isTransientNetworkOrServerError(streamErr)) {
          await sleep(450);
          continue;
        }

        break;
      }
    }
  }

  throw lastError ?? new Error('Không nhận được phản hồi từ Gemini API.');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      env: process.env.NODE_ENV || 'development',
      hasGeminiKey: getConfiguredGeminiKey() !== null,
      primaryModel: PRIMARY_MODEL,
      fallbackModel: FALLBACK_FREE_MODEL,
    });
  });

  app.get('/api/assistant/corpus-meta', (_req: Request, res: Response) => {
    try {
      const corpus = loadV3Corpus();
      const hasGeminiKey = getConfiguredGeminiKey() !== null;
      res.json({
        methodology: corpus.methodology,
        generatedAt: corpus.generatedAt,
        totalPagesIndexed: corpus.totalPagesIndexed,
        primaryScopePagesCount: corpus.primaryScopePagesCount,
        indexTable: corpus.indexTable,
        hasGeminiKey,
        model: PRIMARY_MODEL,
        fallbackModel: FALLBACK_FREE_MODEL,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi nạp dữ liệu chỉ mục V3.';
      res.status(500).json({ errorCode: 'CORPUS_LOAD_ERROR', message: msg });
    }
  });

  app.post('/api/assistant/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!rawMessage) {
      res.status(400).json({
        errorCode: 'INVALID_REQUEST',
        message: 'Vui lòng nhập nội dung câu hỏi trước khi gửi.',
      });
      return;
    }

    if (rawMessage.length > 4000) {
      res.status(400).json({
        errorCode: 'MESSAGE_TOO_LONG',
        message: 'Câu hỏi vượt quá giới hạn 4.000 ký tự. Vui lòng rút gọn câu hỏi.',
      });
      return;
    }

    const rawSubject = body?.subjectFilter;
    const subjectFilter: SubjectFilter =
      typeof rawSubject === 'string' && ALLOWED_SUBJECT_FILTERS.has(rawSubject as SubjectFilter)
        ? (rawSubject as SubjectFilter)
        : 'all';

    const rawGrade = body?.gradeFilter;
    const gradeFilter: GradeFilter =
      typeof rawGrade === 'string' && ALLOWED_GRADE_FILTERS.has(rawGrade as GradeFilter)
        ? (rawGrade as GradeFilter)
        : 'all';

    const rawMode = body?.queryMode;
    const queryMode: QueryMode =
      typeof rawMode === 'string' && ALLOWED_QUERY_MODES.has(rawMode as QueryMode)
        ? (rawMode as QueryMode)
        : 'auto';

    const history = sanitizeHistory(body?.history);
    const designContext = sanitizeDesignContext(body?.designContext);
    const continueFromText =
      typeof body?.continueFromText === 'string'
        ? body.continueFromText.trim().slice(0, 12000)
        : '';

    const apiKey = getConfiguredGeminiKey();
    if (!apiKey) {
      res.status(503).json({
        errorCode: 'MISSING_API_KEY',
        message:
          'Chưa tìm thấy GEMINI_API_KEY trên máy chủ runtime. Vui lòng cấu hình biến môi trường GEMINI_API_KEY để sử dụng trợ lý AI.',
      });
      return;
    }

    const retrievalQuery = [
      designContext?.strandLabel,
      designContext?.topicTitle,
      designContext?.selectedOutcome,
      rawMessage,
    ]
      .filter(Boolean)
      .join(' ');

    let retrieval;
    try {
      retrieval = retrieveRelevantChunks({
        query: retrievalQuery,
        subjectFilter,
        gradeFilter,
        queryMode,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi truy xuất kho tài liệu V3.';
      res.status(500).json({ errorCode: 'RAG_RETRIEVAL_ERROR', message: msg });
      return;
    }

    const v3ContextText = formatV3ContextForModel(retrieval);
    const designContextText = formatDesignContextBlock(designContext);
    const systemInstruction = buildSystemInstruction(
      subjectFilter,
      gradeFilter,
      retrieval.analysis
    );

    const userPromptSections = [v3ContextText];
    if (designContextText) {
      userPromptSections.push(designContextText);
    }
    userPromptSections.push(`CÂU HỎI / YÊU CẦU CỦA NGƯỜI DÙNG:\n${rawMessage}`);
    const modeChecklist = buildUserModeChecklist(retrieval.analysis.effectiveMode);
    if (modeChecklist) {
      userPromptSections.push(modeChecklist);
    }

    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [
      ...history.map((turn) => ({
        role: turn.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user',
        parts: [
          {
            text: userPromptSections.join('\n\n---\n'),
          },
        ],
      },
    ];

    if (continueFromText) {
      contents.push(
        {
          role: 'model',
          parts: [{ text: continueFromText }],
        },
        {
          role: 'user',
          parts: [
            {
              text:
                'Phần trả lời trên bị gián đoạn giữa chừng. Hãy viết TIẾP NGAY từ chỗ vừa dừng (không lặp lại các phần đã viết ở trên), giữ đúng định dạng của chế độ hiện tại, tuyệt đối không tự tạo trích dẫn [TL0X – Trang Y] cho phân tích/đề xuất của AI và hoàn tất cho đến hết mục ### Căn cứ đối chiếu nguồn.',
            },
          ],
        }
      );
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.flushHeaders?.();

    writeSseEvent(res, {
      type: 'retrieval_meta',
      retrievedCount: retrieval.citations.length,
      appliedFilters: { subjectFilter, gradeFilter },
      requestedMode: queryMode,
      effectiveMode: retrieval.analysis.effectiveMode,
    });

    let streamedPartialText = continueFromText;

    try {
      const ai = new GoogleGenAI({ apiKey });

      const isDesignMode =
        retrieval.analysis.effectiveMode === 'outcome-analysis' ||
        retrieval.analysis.effectiveMode === 'teaching-activities';
      const maxOutputTokens = isDesignMode ? 8192 : 4096;

      const primaryGen = await generateWithRetryAndFallback(
        ai,
        contents,
        systemInstruction,
        (delta) => {
          streamedPartialText += delta;
          writeSseEvent(res, { type: 'delta', text: delta });
        },
        maxOutputTokens
      );

      let fullAnswerText = continueFromText
        ? `${continueFromText}${primaryGen.text}`
        : primaryGen.text;
      let truncatedUnresolved = primaryGen.finishReason === 'MAX_TOKENS';
      let truncationNotice = '';

      // Kiểm tra tính đầy đủ của cấu trúc đối với 2 chế độ thiết kế dạy học (tối đa 1 lượt nối tiếp)
      if (isDesignMode && !continueFromText) {
        const completeness = checkDesignOutputCompleteness(
          retrieval.analysis.effectiveMode,
          fullAnswerText,
          primaryGen.finishReason
        );

        if (!completeness.isComplete) {
          const repairPrompt =
            retrieval.analysis.effectiveMode === 'outcome-analysis'
              ? `Câu trả lời vừa tạo còn thiếu hoặc bị cắt tại các mục: ${completeness.missingSummary.join('; ')}. Hãy viết TIẾP NGAY các mục còn thiếu theo đúng tiêu đề Markdown \`###\` (không lặp lại các mục đã hoàn chỉnh, tách rõ nội dung chính thức với phân tích của AI và không gắn mã \`[TL0X – Trang Y]\` cho phân tích của AI).`
              : `Câu trả lời vừa tạo còn thiếu hoặc bị cắt tại: ${completeness.missingSummary.join('; ')}. Hãy viết TIẾP NGAY phần còn thiếu để hoàn thiện đầy đủ cấu trúc 10 mục cho từng hoạt động (gồm bảng 2 cột GV–HS chi tiết, Sản phẩm học tập, Tiêu chí và cách đánh giá, Lưu ý an toàn riêng) và kết thúc bằng \`### Căn cứ đối chiếu nguồn\`. Không lặp lại phần đã viết hoàn chỉnh và tuyệt đối không gắn mã \`[TL0X – Trang Y]\` cho đề xuất của AI.`;

          writeSseEvent(res, { type: 'delta', text: '\n\n' });
          fullAnswerText += '\n\n';
          streamedPartialText = fullAnswerText;

          try {
            const continuation = await generateWithRetryAndFallback(
              ai,
              [
                ...contents,
                { role: 'model', parts: [{ text: primaryGen.text }] },
                { role: 'user', parts: [{ text: repairPrompt }] },
              ],
              systemInstruction,
              (delta) => {
                streamedPartialText += delta;
                writeSseEvent(res, { type: 'delta', text: delta });
              },
              4096
            );
            fullAnswerText += continuation.text;
            truncatedUnresolved = continuation.finishReason === 'MAX_TOKENS';
            if (truncatedUnresolved) {
              truncationNotice = 'Phản hồi chạm giới hạn độ dài đầu ra nên có thể chưa kết thúc trọn vẹn.';
            }
          } catch (contErr) {
            console.error('[UED AI] Continuation check failed:', contErr);
            const mappedCont = mapUpstreamGeminiError(contErr);
            truncatedUnresolved = true;
            truncationNotice = mappedCont.message;
          }
        }
      } else if (truncatedUnresolved) {
        truncationNotice = 'Phản hồi tạm dừng do đạt giới hạn độ dài một lượt trả lời.';
      }

      const verifiedCitations = filterVerifiedCitations(
        fullAnswerText,
        retrieval.citations
      );

      writeSseEvent(res, {
        type: 'citations_verified',
        citations: verifiedCitations,
      });

      if (truncatedUnresolved) {
        writeSseEvent(res, {
          type: 'interrupted',
          errorCode: 'MAX_TOKENS',
          message:
            truncationNotice ||
            'Phản hồi tạm dừng giữa chừng do đạt giới hạn độ dài. Bạn có thể bấm "Tiếp tục trả lời".',
          partialLength: fullAnswerText.length,
        });
      } else {
        writeSseEvent(res, { type: 'done' });
      }
      res.end();
    } catch (err) {
      console.error('[UED AI /api/assistant/chat error]', err);
      const actualCause =
        err instanceof PartialStreamInterruptedError ? err.causeError : err;
      const mapped = mapUpstreamGeminiError(actualCause);
      const preservedText =
        err instanceof PartialStreamInterruptedError
          ? streamedPartialText
          : streamedPartialText.trim().length > 0
            ? streamedPartialText
            : '';

      if (preservedText.trim().length > 0) {
        const verifiedPartialCitations = filterVerifiedCitations(
          preservedText,
          retrieval.citations
        );
        writeSseEvent(res, {
          type: 'citations_verified',
          citations: verifiedPartialCitations,
        });
        writeSseEvent(res, {
          type: 'interrupted',
          errorCode: mapped.errorCode,
          message: mapped.message,
          partialLength: preservedText.length,
        });
      } else {
        writeSseEvent(res, {
          type: 'error',
          errorCode: mapped.errorCode,
          message: mapped.message,
        });
      }
      res.end();
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      errorCode: 'API_NOT_FOUND',
      message: 'Đường dẫn API không tồn tại.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.use((req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (!fs.existsSync(indexHtmlPath)) {
        res.status(503).send('Ứng dụng chưa được build. Vui lòng chạy npm run build trước khi khởi động chế độ production.');
        return;
      }
      res.sendFile(indexHtmlPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UED AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start UED AI server:', err);
  process.exit(1);
});
