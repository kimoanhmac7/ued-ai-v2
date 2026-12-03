export interface OverviewStatCard {
  id: string;
  value: string;
  label: string;
  detail: string;
  themeKey: 'blue' | 'lavender' | 'mint' | 'cream';
}

export interface DevelopmentStageItem {
  code: string;
  title: string;
  description: string;
  themeKey: 'blue' | 'lavender' | 'mint' | 'cream';
}

export interface RubricCriterion {
  name: string;
  maxPoints: number;
  themeKey: 'blue' | 'mint' | 'lavender' | 'pink';
}

export interface V1V2GroupDatum {
  group: string;
  v1: number;
  v2: number;
  max: number;
}

export interface V2V3QuestionDatum {
  question: string;
  v2: number;
  v3: number;
}

export interface V2ErrorStatDatum {
  code: string;
  description: string;
  count: number;
  fill: string;
}

export interface UedAiQuestionDatum {
  question: string;
  score: number;
  max: number;
}

export interface V1LimitationItem {
  question: string;
  note: string;
}

export interface V2ErrorDetailItem {
  question: string;
  codes: string;
  content: string;
}

export interface V3FixComparisonItem {
  question: string;
  v2Issue: string;
  v3Result: string;
  remainingLimit: string;
}

export interface UedAiLimitationItem {
  question: string;
  note: string;
}

export interface DetailedQuestionScore {
  question: string;
  v1: number | null;
  v2: number | null;
  v3: number | null;
  uedAi: number | null;
}

export interface ConclusionCard {
  id: string;
  title: string;
  content: string;
  themeKey: 'blue' | 'mint' | 'pink' | 'cream';
}

export const OVERVIEW_STATS: OverviewStatCard[] = [
  {
    id: 'docs',
    value: '3',
    label: 'Tài liệu chương trình chính thức',
    detail: 'CTGDPT 2018 tổng thể, Tin học và Công nghệ',
    themeKey: 'blue',
  },
  {
    id: 'questions',
    value: '20',
    label: 'Câu hỏi kiểm thử',
    detail: 'Bộ câu hỏi đánh giá chuẩn hóa theo thang 10 điểm',
    themeKey: 'mint',
  },
  {
    id: 'groups',
    value: '4',
    label: 'Nhóm câu hỏi',
    detail: 'Truy xuất · So sánh · Tổng hợp · Phân tích',
    themeKey: 'lavender',
  },
  {
    id: 'stages',
    value: '4',
    label: 'Giai đoạn phát triển',
    detail: 'V1 · V2 · V3 · Website UED AI',
    themeKey: 'cream',
  },
];

export const DEVELOPMENT_STAGES: DevelopmentStageItem[] = [
  {
    code: 'V1',
    title: 'Trợ lý NotebookLM ban đầu',
    description: 'Xây dựng trợ lý ban đầu bằng NotebookLM.',
    themeKey: 'blue',
  },
  {
    code: 'V2',
    title: 'Siết chặt System Prompt',
    description: 'Cải tiến system prompt, kiểm soát nguồn và hạn chế suy diễn.',
    themeKey: 'lavender',
  },
  {
    code: 'V3',
    title: 'Tái cấu trúc kho tài liệu',
    description: 'Tái cấu trúc kho tài liệu thành 11 PDF nội dung và 1 tài liệu chỉ mục.',
    themeKey: 'mint',
  },
  {
    code: 'UED AI',
    title: 'Website tích hợp Gemini & RAG',
    description: 'Xây dựng website, tích hợp Gemini và RAG, tiếp tục kiểm thử và hoàn thiện.',
    themeKey: 'cream',
  },
];

export const SCORING_RUBRIC: RubricCriterion[] = [
  { name: 'Độ chính xác', maxPoints: 3, themeKey: 'blue' },
  { name: 'Độ đầy đủ', maxPoints: 3, themeKey: 'mint' },
  { name: 'Dẫn nguồn', maxPoints: 2, themeKey: 'lavender' },
  { name: 'Không suy diễn', maxPoints: 2, themeKey: 'pink' },
];

export const CHART1_V1_V2_DATA: V1V2GroupDatum[] = [
  { group: 'Truy xuất', v1: 50, v2: 49, max: 50 },
  { group: 'So sánh', v1: 42, v2: 42, max: 50 },
  { group: 'Tổng hợp', v1: 44, v2: 42, max: 50 },
  { group: 'Phân tích', v1: 45, v2: 44, max: 50 },
];

export const CHART1_SUMMARY = {
  v1Total: 181,
  v2Total: 177,
  maxTotal: 200,
  v1Percent: '90,5%',
  v2Percent: '88,5%',
  diffNote: 'Giảm 4 điểm (−2 điểm phần trăm)',
  requiredNote:
    'Đây là điểm dự kiến và sơ bộ. V1 chưa có điểm chi tiết theo từng tiêu chí, các trích dẫn chưa được xác minh đồng đều. Không kết luận V1 tốt hơn V2 hoặc việc cải tiến prompt làm giảm chất lượng AI.',
};

export const CHART2_V2_V3_DATA: V2V3QuestionDatum[] = [
  { question: 'Q09', v2: 8, v3: 9 },
  { question: 'Q10', v2: 7, v3: 8 },
  { question: 'Q14', v2: 7, v3: 8 },
  { question: 'Q15', v2: 8, v3: 8 },
];

export const CHART2_SUMMARY = {
  v2Score: '30/40 điểm (75%)',
  v3Score: '33/40 điểm (82,5%)',
  pointGain: '+3 điểm',
  percentGain: '+7,5 điểm phần trăm',
  note: 'Chỉ kiểm thử lại 4 câu hỏi. V2 có một số lượt bật Web, trong khi V3 tắt Web và Drive. Đây là yếu tố gây nhiễu. Không kết luận V3 tốt hơn trên toàn bộ 20 câu hỏi hoặc quy toàn bộ mức tăng điểm cho việc tái cấu trúc tài liệu.',
};

export const CHART3_V2_ERRORS_DATA: V2ErrorStatDatum[] = [
  {
    code: 'E09',
    description: 'Suy diễn, nhận định quá tuyệt đối hoặc phân tích chưa tách rõ',
    count: 9,
    fill: '#E987B1',
  },
  {
    code: 'E03',
    description: 'Sai vị trí mục, số trang hoặc trích dẫn',
    count: 5,
    fill: '#9C84E8',
  },
  {
    code: 'E06',
    description: 'Nhầm khối lớp hoặc phạm vi chương trình',
    count: 4,
    fill: '#6AA8F5',
  },
  {
    code: 'E04',
    description: 'Vấn đề về nguồn dẫn chứng',
    count: 2,
    fill: '#EBB34B',
  },
  {
    code: 'E08',
    description: 'Chưa có định nghĩa rõ trong bảng dữ liệu',
    count: 1,
    fill: '#61C498',
  },
];

export const CHART3_SUMMARY = {
  totalOccurrences: 21,
  affectedQuestions: '14/20 câu hỏi',
  notes: [
    'Tổng cộng 21 lượt ghi nhận mã lỗi trên 14/20 câu hỏi. Một câu hỏi có thể xuất hiện nhiều mã lỗi.',
    'Không tự đặt định nghĩa cho E08. Không coi số lượt lỗi là số câu trả lời sai hoàn toàn.',
  ],
};

export const CHART4_UED_AI_DONUT = [
  { name: 'Tỷ lệ đạt điểm', value: 92.5, points: 37, fill: '#57C296' },
  { name: 'Tỷ lệ điểm bị trừ', value: 7.5, points: 3, fill: '#F19BC0' },
];

export const CHART4_UED_AI_QUESTIONS: UedAiQuestionDatum[] = [
  { question: 'Q04', score: 10, max: 10 },
  { question: 'Q07', score: 9, max: 10 },
  { question: 'Q11', score: 9, max: 10 },
  { question: 'Q16', score: 9, max: 10 },
];

export const CHART4_SUMMARY = {
  totalScore: '37/40',
  achievedPercent: '92,5%',
  deductedPercent: '7,5%',
  averageScore: '9,25/10',
  note: 'Kết quả sơ bộ trước lần tinh chỉnh prompt gần nhất. Chưa xác minh toàn bộ trích dẫn. Chưa kiểm thử lại sau lần tinh chỉnh cuối cùng. Không so sánh trực tiếp với V3 vì nhóm câu hỏi khác nhau.',
};

export const V1_LIMITATIONS: V1LimitationItem[] = [
  { question: 'Q06', note: 'Cần kiểm tra ví dụ và phạm vi chương trình.' },
  { question: 'Q07', note: 'Diễn giải mở rộng cần kiểm chứng.' },
  { question: 'Q08', note: 'Mốc thời gian 2–3 năm cần kiểm chứng.' },
  { question: 'Q09', note: 'Cần kiểm tra yêu cầu theo cấp học.' },
  { question: 'Q10', note: 'Cần kiểm tra ví dụ theo lớp và kí hiệu.' },
  { question: 'Q11', note: 'Vai trò mở rộng cần kiểm chứng.' },
  { question: 'Q12', note: 'Chưa phân biệt rõ ví dụ và quy định.' },
  { question: 'Q13', note: 'Chưa tách đề xuất STEM với quy định chính thức.' },
  { question: 'Q14', note: 'Mốc 2–3 năm chưa có căn cứ tại đoạn đối chiếu ban đầu.' },
  { question: 'Q15', note: 'Cần kiểm tra nội dung bảo vệ tài khoản và phạm vi.' },
  { question: 'Q16', note: 'Diễn đạt hậu quả quá chắc chắn.' },
  { question: 'Q17', note: 'Thiếu mặt tích cực của thực hành theo mẫu, nhận định tuyệt đối hóa.' },
  { question: 'Q18', note: 'Phản bác đúng tiền đề 140 tiết nhưng lý do phân bổ cần kiểm chứng.' },
  { question: 'Q20', note: 'Không bịa điều khoản nhưng diễn giải quyền sở hữu AI chưa chặt chẽ.' },
];

export const V2_ERROR_DETAILS: V2ErrorDetailItem[] = [
  { question: 'Q01', codes: 'E03', content: 'Vị trí mục chưa chuẩn' },
  { question: 'Q06', codes: 'E09', content: 'Chưa tách rõ nội dung phân tích' },
  { question: 'Q07', codes: 'E09', content: 'Phân biệt hai năng lực quá tuyệt đối' },
  { question: 'Q08', codes: 'E03', content: 'Sai trang trích dẫn' },
  { question: 'Q09', codes: 'E06', content: 'Nhầm nội dung lớp 6' },
  { question: 'Q10', codes: 'E06, E03, E09', content: 'Nhầm lớp, vấn đề trích dẫn và suy diễn' },
  { question: 'Q12', codes: 'E06, E09', content: 'Ví dụ ngoài phạm vi' },
  { question: 'Q13', codes: 'E09', content: 'Nhận định tuyệt đối' },
  { question: 'Q14', codes: 'E03, E09', content: 'Số trang vượt phạm vi tài liệu' },
  { question: 'Q15', codes: 'E06, E03', content: 'Nhầm nội dung lớp 6 và vấn đề trích dẫn' },
  { question: 'Q17', codes: 'E09', content: 'Nhận định tuyệt đối' },
  { question: 'Q18', codes: 'E09', content: 'Lý giải thiếu căn cứ' },
  { question: 'Q19', codes: 'E04', content: 'Thiếu nguồn trong văn bản sao chép' },
  { question: 'Q20', codes: 'E04, E08, E09', content: 'Vấn đề nguồn và suy diễn' },
];

export const V3_FIX_COMPARISON: V3FixComparisonItem[] = [
  {
    question: 'Q09',
    v2Issue: 'Nhầm lớp 6',
    v3Result: 'Khắc phục E06',
    remainingLimit: 'Còn sai trang',
  },
  {
    question: 'Q10',
    v2Issue: 'Nhầm lớp và suy diễn',
    v3Result: 'Khắc phục E06',
    remainingLimit: 'Quy trình và ví dụ chưa kiểm chứng hết',
  },
  {
    question: 'Q14',
    v2Issue: 'Trích dẫn vượt phạm vi',
    v3Result: 'Xác định chu kỳ 2–3 năm có căn cứ tại TL02 trang 81 theo ghi nhận nghiên cứu',
    remainingLimit: 'Vẫn sai trang dẫn; cần rà soát lại V2',
  },
  {
    question: 'Q15',
    v2Issue: 'Nhầm lớp 6',
    v3Result: 'Khắc phục E06',
    remainingLimit: 'Còn thiếu căn cứ pháp lý',
  },
];

export const UED_AI_LIMITATIONS: UedAiLimitationItem[] = [
  {
    question: 'Q04',
    note: 'Trả lời đủ năm thành phần năng lực tin học nhưng chưa mở kiểm tra toàn bộ nguồn.',
  },
  {
    question: 'Q07',
    note: 'Nhận định phân tích hơi tuyệt đối. Lần chọn sai bộ lọc không được tính vào điểm kiểm thử.',
  },
  {
    question: 'Q11',
    note: 'Thiếu mục tiêu Tin học trực tiếp tại TL02 trang 7.',
  },
  {
    question: 'Q16',
    note: 'Một số kết luận quá tuyệt đối.',
  },
];

export const DETAILED_SCORES_20: DetailedQuestionScore[] = [
  { question: 'Q01', v1: 10, v2: 9, v3: null, uedAi: null },
  { question: 'Q02', v1: 10, v2: 10, v3: null, uedAi: null },
  { question: 'Q03', v1: 10, v2: 10, v3: null, uedAi: null },
  { question: 'Q04', v1: 10, v2: 10, v3: null, uedAi: 10 },
  { question: 'Q05', v1: 10, v2: 10, v3: null, uedAi: null },
  { question: 'Q06', v1: 8, v2: 9, v3: null, uedAi: null },
  { question: 'Q07', v1: 9, v2: 9, v3: null, uedAi: 9 },
  { question: 'Q08', v1: 8, v2: 9, v3: null, uedAi: null },
  { question: 'Q09', v1: 9, v2: 8, v3: 9, uedAi: null },
  { question: 'Q10', v1: 8, v2: 7, v3: 8, uedAi: null },
  { question: 'Q11', v1: 9, v2: 10, v3: null, uedAi: 9 },
  { question: 'Q12', v1: 9, v2: 8, v3: null, uedAi: null },
  { question: 'Q13', v1: 9, v2: 9, v3: null, uedAi: null },
  { question: 'Q14', v1: 8, v2: 7, v3: 8, uedAi: null },
  { question: 'Q15', v1: 9, v2: 8, v3: 8, uedAi: null },
  { question: 'Q16', v1: 9, v2: 10, v3: null, uedAi: 9 },
  { question: 'Q17', v1: 8, v2: 9, v3: null, uedAi: null },
  { question: 'Q18', v1: 9, v2: 9, v3: null, uedAi: null },
  { question: 'Q19', v1: 10, v2: 8, v3: null, uedAi: null },
  { question: 'Q20', v1: 9, v2: 8, v3: null, uedAi: null },
];

export const RESEARCH_CONCLUSIONS: ConclusionCard[] = [
  {
    id: 'achieved',
    title: 'Kết quả đạt được',
    content:
      'Xây dựng được trợ lý AI hỗ trợ truy vấn và phân tích chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.',
    themeKey: 'blue',
  },
  {
    id: 'improvement',
    title: 'Hiệu quả cải tiến',
    content:
      'Kết quả kiểm thử có trọng tâm cho thấy V3 khắc phục được một số lỗi nhầm khối lớp. Điểm số trên cùng 4 câu tăng từ 30/40 lên 33/40.',
    themeKey: 'mint',
  },
  {
    id: 'limitations',
    title: 'Hạn chế',
    content:
      'AI vẫn có thể mắc lỗi trích dẫn, thiếu nội dung, suy diễn hoặc khẳng định quá tuyệt đối. Quy mô kiểm thử còn nhỏ và chưa xác minh đồng đều toàn bộ nguồn.',
    themeKey: 'pink',
  },
  {
    id: 'lessons',
    title: 'Bài học kinh nghiệm',
    content:
      'Cần chuẩn hóa tài liệu nguồn, xây dựng prompt rõ ràng, kiểm soát phạm vi truy xuất, đối chiếu câu trả lời với tài liệu chính thức và kiểm thử lại sau mỗi lần cải tiến.',
    themeKey: 'cream',
  },
];
