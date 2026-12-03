export type PromptGroupId = 'truy-xuat' | 'so-sanh' | 'tong-hop' | 'phan-tich';

export type SubjectFilterValue = 'all' | 'tin-hoc' | 'cong-nghe' | 'tong-the';
export type GradeFilterValue = 'all' | 'Lớp 3' | 'Lớp 4' | 'Lớp 5';
export type QueryMode =
  | 'auto'
  | 'retrieve'
  | 'compare'
  | 'synthesize'
  | 'analyze'
  | 'outcome-analysis'
  | 'teaching-activities';
export type EffectiveQueryMode = Exclude<QueryMode, 'auto'>;
export type QueryModeGroup = 'research' | 'design';

export interface QueryModeOption {
  value: QueryMode;
  label: string;
  description: string;
  group: QueryModeGroup;
}

export interface SamplePromptItem {
  id: string;
  text: string;
  targetScope: string;
}

export interface PromptGroup {
  id: PromptGroupId;
  number: string;
  title: string;
  description: string;
  prompts: SamplePromptItem[];
}

export interface FilterOption<T extends string> {
  value: T;
  label: string;
  shortLabel?: string;
}

export const QUERY_MODE_OPTIONS: QueryModeOption[] = [
  {
    value: 'auto',
    label: 'Tự động',
    description: 'Tự động nhận diện ý định câu hỏi để chọn chiến lược truy xuất và trình bày phù hợp.',
    group: 'research',
  },
  {
    value: 'retrieve',
    label: 'Truy xuất',
    description: 'Tra cứu chính xác nội dung, yêu cầu cần đạt và quy định kèm trích dẫn nguyên văn.',
    group: 'research',
  },
  {
    value: 'compare',
    label: 'So sánh',
    description: 'Đối chiếu nội dung, mức độ yêu cầu giữa các khối lớp 3–5 hoặc giữa Tin học và Công nghệ.',
    group: 'research',
  },
  {
    value: 'synthesize',
    label: 'Tổng hợp',
    description: 'Hệ thống hóa kiến thức xuyên suốt từ nhiều nguồn (TL01, TL02, TL03) thành khung tổng quan.',
    group: 'research',
  },
  {
    value: 'analyze',
    label: 'Phân tích',
    description: 'Phân tích chương trình, đánh giá nhận định, phát hiện tiền đề sai và tình huống giáo dục.',
    group: 'research',
  },
  {
    value: 'outcome-analysis',
    label: 'Phân tích yêu cầu cần đạt',
    description: 'Bóc tách động từ, mức độ thực hiện, kiến thức, kĩ năng, năng lực, phẩm chất và minh chứng đánh giá theo 7 bước.',
    group: 'design',
  },
  {
    value: 'teaching-activities',
    label: 'Gợi ý hoạt động dạy học',
    description: 'Đề xuất 2–3 ý tưởng hoạt động sáng tạo, trải nghiệm, phù hợp tiểu học kèm tiến trình GV – HS và đánh giá.',
    group: 'design',
  },
];

export const TEACHING_DURATION_OPTIONS = [
  '10–15 phút',
  '15–20 phút',
  '1 tiết (35 phút)',
  '2 tiết (70 phút)',
] as const;

export const TEACHING_GROUPING_OPTIONS = [
  'Cá nhân',
  'Nhóm đôi',
  'Nhóm nhỏ (4–6 HS)',
  'Cả lớp',
] as const;

export const TEACHING_FACILITY_OPTIONS = [
  'Phòng máy tính có Internet',
  'Phòng học có máy chiếu',
  'Không có máy tính (Unplugged)',
  'Dụng cụ thủ công đơn giản',
] as const;

export const TEACHING_METHOD_OPTIONS = [
  'Trò chơi học tập',
  'Trải nghiệm – thực hành',
  'Giải quyết vấn đề',
  'Khám phá – trực quan',
  'Dự án nhỏ',
] as const;

export const ASSISTANT_PAGE_INFO = {
  kicker: 'PHÂN HỆ 02 · TRỢ LÝ AI TRUY VẤN TÀI LIỆU CHÍNH THỨC (RAG V3)',
  title: 'UED AI – TRỢ LÝ TRUY VẤN VÀ PHÂN TÍCH CHƯƠNG TRÌNH',
  description:
    'Trợ lý AI tích hợp trực tiếp trên hệ thống, truy xuất dữ liệu từ 03 văn bản Chương trình GDPT 2018 gốc theo cấu trúc chỉ mục V3.',
  welcomeTitle: 'Xin chào! Tôi là Trợ lý nghiên cứu UED AI',
  welcomeBody:
    'Tôi hỗ trợ sinh viên sư phạm, giáo viên và người nghiên cứu truy vấn, so sánh, tổng hợp và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học (Lớp 3, Lớp 4, Lớp 5). Mọi câu trả lời đều được truy xuất trực tiếp từ 03 tài liệu PDF chính thức theo cấu trúc dữ liệu V3 (12 phân vùng và bảng chỉ mục nguồn) kèm trích dẫn mã tài liệu, tên mục và số trang gốc để kiểm chứng.',
} as const;

export const SUBJECT_FILTER_OPTIONS: FilterOption<SubjectFilterValue>[] = [
  { value: 'all', label: 'Tất cả tài liệu', shortLabel: 'Tất cả' },
  { value: 'tin-hoc', label: 'Môn Tin học (TL02)', shortLabel: 'Tin học' },
  { value: 'cong-nghe', label: 'Môn Công nghệ (TL03)', shortLabel: 'Công nghệ' },
  { value: 'tong-the', label: 'Chương trình tổng thể (TL01)', shortLabel: 'Tổng thể' },
];

export const GRADE_FILTER_OPTIONS: FilterOption<GradeFilterValue>[] = [
  { value: 'all', label: 'Tất cả (Lớp 3–5)' },
  { value: 'Lớp 3', label: 'Lớp 3' },
  { value: 'Lớp 4', label: 'Lớp 4' },
  { value: 'Lớp 5', label: 'Lớp 5' },
];

export const PROMPT_GROUPS: PromptGroup[] = [
  {
    id: 'truy-xuat',
    number: '01',
    title: 'Truy xuất',
    description: 'Tìm kiếm chính xác mục tiêu, yêu cầu cần đạt, thời lượng hoặc nội dung theo từng khối lớp.',
    prompts: [
      {
        id: 'tx-1',
        targetScope: 'Tin học · Lớp 3',
        text: 'Nêu đầy đủ các yêu cầu cần đạt của chủ đề "Làm quen với máy tính" trong Chương trình môn Tin học lớp 3 (CTGDPT 2018), kèm số trang trích dẫn từ tài liệu TL02.',
      },
      {
        id: 'tx-2',
        targetScope: 'Công nghệ · Lớp 4',
        text: 'Liệt kê mục tiêu và nội dung giáo dục thuộc chủ đề "Công nghệ và đời sống" ở môn Công nghệ lớp 4 theo văn bản TL03.',
      },
      {
        id: 'tx-3',
        targetScope: 'Tổng thể · Tiểu học',
        text: 'Theo Chương trình tổng thể (TL01), thời lượng giáo dục và kế hoạch dạy học môn Tin học và Công nghệ ở lớp 3, lớp 4, lớp 5 được quy định như thế nào?',
      },
    ],
  },
  {
    id: 'so-sanh',
    number: '02',
    title: 'So sánh',
    description: 'Đối chiếu mức độ yêu cầu, mạch kiến thức và biểu hiện năng lực giữa các lớp 3, 4 và 5.',
    prompts: [
      {
        id: 'ss-1',
        targetScope: 'Tin học · Lớp 3–5',
        text: 'So sánh sự phát triển yêu cầu cần đạt về năng lực "Sử dụng và quản lý các phương tiện công nghệ thông tin và truyền thông" (NLa) môn Tin học qua lớp 3, lớp 4 và lớp 5.',
      },
      {
        id: 'ss-2',
        targetScope: 'Công nghệ · Lớp 3–5',
        text: 'Đối chiếu nội dung và mức độ yêu cầu thực hành thiết kế sản phẩm thủ công kỹ thuật ở môn Công nghệ lớp 3, lớp 4 và lớp 5 trong tài liệu TL03.',
      },
      {
        id: 'ss-3',
        targetScope: 'Liên môn · Tiểu học',
        text: 'So sánh định hướng phương pháp dạy học và hình thức đánh giá kết quả giáo dục giữa môn Tin học (TL02) và môn Công nghệ (TL03) ở cấp tiểu học.',
      },
    ],
  },
  {
    id: 'tong-hop',
    number: '03',
    title: 'Tổng hợp',
    description: 'Hệ thống hóa các mạch nội dung, thành phần năng lực hoặc quy định đánh giá thành khung tổng quan.',
    prompts: [
      {
        id: 'th-1',
        targetScope: 'Tin học · Tiểu học',
        text: 'Tổng hợp cấu trúc 05 thành phần năng lực tin học đặc thù (NLa đến NLe) và biểu hiện cụ thể ở cấp tiểu học dựa trên tài liệu TL02.',
      },
      {
        id: 'th-2',
        targetScope: 'Công nghệ · Tiểu học',
        text: 'Tổng hợp toàn bộ các mạch nội dung cốt lõi của môn Công nghệ từ lớp 3 đến lớp 5 thành bảng tóm tắt kèm căn cứ trang trong văn bản TL03.',
      },
      {
        id: 'th-3',
        targetScope: 'Tổng thể & Bộ môn',
        text: 'Tổng hợp các nguyên tắc đánh giá kết quả giáo dục cấp tiểu học từ Chương trình tổng thể (TL01) và cách cụ thể hóa trong môn Tin học, Công nghệ.',
      },
    ],
  },
  {
    id: 'phan-tich',
    number: '04',
    title: 'Phân tích',
    description: 'Phân tích tính kế thừa, logic phát triển chương trình và kiểm chứng nhận định, tình huống sư phạm.',
    prompts: [
      {
        id: 'pt-1',
        targetScope: 'Tin học · Lớp 3–5',
        text: 'Phân tích tính kế thừa theo chiều dọc của mạch nội dung "Giải quyết vấn đề với sự trợ giúp của máy tính" từ lớp 3 lên lớp 4 và lớp 5.',
      },
      {
        id: 'pt-2',
        targetScope: 'Công nghệ · Lớp 3–5',
        text: 'Phân tích cách các yêu cầu cần đạt môn Công nghệ tiểu học góp phần hình thành năng lực giải quyết vấn đề và sáng tạo quy định trong Chương trình tổng thể (TL01).',
      },
      {
        id: 'pt-3',
        targetScope: 'Kiểm chứng nhận định',
        text: 'Phân tích nhận định sau đúng hay sai: "Môn Tin học ở tiểu học là môn tự chọn và học sinh lớp 5 phải học lập trình Python và cơ sở dữ liệu quan hệ".',
      },
    ],
  },
];

export const V3_ARCHITECTURE_SUMMARY =
  'Kho tri thức RAG được tổ chức từ 03 tệp PDF gốc (196 trang) thành 12 phân vùng dữ liệu có cấu trúc kèm bảng chỉ mục nguồn (mã tài liệu, môn học, khối lớp, tên mục và số trang gốc). Hệ thống không sử dụng Google Search hay nguồn bên ngoài phạm vi nghiên cứu.';
