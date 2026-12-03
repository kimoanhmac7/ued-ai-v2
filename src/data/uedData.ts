export interface NavSubItem {
  label: string;
  targetId: string;
  moduleId?: string;
  status?: 'active' | 'developing';
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  subItems?: NavSubItem[];
}

export interface QuickAccessItem {
  id: string;
  iconKey: 'ai' | 'library' | 'evaluate';
  title: string;
  description: string;
  targetId: string;
  moduleId?: string;
}

export interface CurriculumProgram {
  id: 'tin-hoc' | 'cong-nghe';
  code: string;
  title: string;
  scopeLabel: string;
  imagePlaceholderTitle: string;
  imagePlaceholderCaption: string;
  items: string[];
  ctaLabel: string;
  relatedModules: string[];
}

export interface ResearchStep {
  number: string;
  title: string;
  phase: string;
}

export type ModuleGroupId = 'portal-ai' | 'curriculum-analysis' | 'testing-reporting';

export interface EcosystemModule {
  id: string;
  number: string;
  name: string;
  group: ModuleGroupId;
  groupTitle: string;
  iconKey:
    | 'home'
    | 'bot'
    | 'library'
    | 'map'
    | 'checklist'
    | 'compare'
    | 'compass'
    | 'help'
    | 'shield'
    | 'chart'
    | 'journal'
    | 'file';
  description: string;
  details?: string[];
  status: 'active' | 'developing';
  plannedScope: string;
}

export interface ResearcherField {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export const ASSETS = {
  logo: '/assets/aistudio/image_c058a29c.png',
  campus: '/assets/aistudio/image_64c596b6.png',
} as const;

export const SITE_INFO = {
  university: 'ĐẠI HỌC ĐÀ NẴNG – TRƯỜNG ĐẠI HỌC SƯ PHẠM',
  brand: 'UED AI',
  slogan: 'KẾT NỐI TRI THỨC – KIẾN TẠO TƯƠNG LAI',
  heroKicker: 'ĐỔI MỚI GIÁO DỤC CÙNG TRÍ TUỆ NHÂN TẠO',
  heroTitleLine1: 'KHÁM PHÁ CHƯƠNG TRÌNH GIÁO DỤC',
  heroTitleLine2: 'TRONG KỶ NGUYÊN SỐ',
  heroDescription:
    'Trợ lý truy vấn và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.',
  heroCta: 'KHÁM PHÁ HỆ THỐNG',
  courseName: 'Phân tích và phát triển chương trình giáo dục',
  disclaimer:
    'UED AI là sản phẩm nghiên cứu học phần của sinh viên Trường Đại học Sư phạm – Đại học Đà Nẵng, không phải website chính thức của Nhà trường.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'trang-chu',
    label: 'TRANG CHỦ',
    href: '#trang-chu',
  },
  {
    id: 'gioi-thieu',
    label: 'GIỚI THIỆU',
    href: '#gioi-thieu',
  },
  {
    id: 'chuong-trinh',
    label: 'CHƯƠNG TRÌNH',
    href: '#chuong-trinh',
    subItems: [
      { label: 'Chương trình Tin học (Lớp 3–5)', targetId: '#ban-do-tin-hoc', status: 'active' },
      { label: 'Chương trình Công nghệ (Lớp 3–5)', targetId: '#ban-do-cong-nghe', status: 'active' },
      { label: 'Tra cứu yêu cầu cần đạt', targetId: '#tra-cuu-yeu-cau-can-dat', moduleId: '05', status: 'active' },
    ],
  },
  {
    id: 'tro-ly-ai',
    label: 'TRỢ LÝ AI',
    href: '#tro-ly-ai-page',
    subItems: [
      { label: 'Trợ lý AI truy vấn tài liệu', targetId: '#tro-ly-ai-page', moduleId: '02', status: 'active' },
      { label: 'Kho tài liệu số chính thức', targetId: '#kho-tai-lieu-so', moduleId: '03', status: 'active' },
    ],
  },
  {
    id: 'quy-trinh',
    label: 'QUY TRÌNH NGHIÊN CỨU',
    href: '#quy-trinh',
  },
  {
    id: 'ket-qua-nghien-cuu',
    label: 'KẾT QUẢ NGHIÊN CỨU',
    href: '#ket-qua-nghien-cuu-page',
    subItems: [
      { label: 'Tổng hợp kết quả nghiên cứu', targetId: '#ket-qua-nghien-cuu-page', moduleId: '10', status: 'active' },
    ],
  },
];

export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: 'qa-ai',
    iconKey: 'ai',
    title: 'TRỢ LÝ AI',
    description: 'Hỏi đáp và truy vấn chương trình.',
    targetId: '#tro-ly-ai-page',
    moduleId: '02',
  },
  {
    id: 'qa-library',
    iconKey: 'library',
    title: 'KHO TÀI LIỆU',
    description: 'Khai thác nguồn văn bản chính thức.',
    targetId: '#kho-tai-lieu-so',
    moduleId: '03',
  },
  {
    id: 'qa-results',
    iconKey: 'evaluate',
    title: 'KẾT QUẢ NGHIÊN CỨU',
    description: 'Tổng hợp kết quả nghiên cứu và đánh giá.',
    targetId: '#ket-qua-nghien-cuu-page',
    moduleId: '10',
  },
];

export const CURRICULUM_PROGRAMS: CurriculumProgram[] = [
  {
    id: 'tin-hoc',
    code: 'MÔN HỌC 01 · CẤP TIỂU HỌC',
    title: 'CHƯƠNG TRÌNH TIN HỌC',
    scopeLabel: 'CTGDPT 2018 · Lớp 3, Lớp 4, Lớp 5',
    imagePlaceholderTitle: 'Khung chờ bổ sung hình ảnh thực tế',
    imagePlaceholderCaption: 'Tư liệu tiết học Tin học cấp tiểu học — Sẽ cập nhật ảnh chụp thực tế.',
    items: [
      'Phạm vi lớp 3, lớp 4 và lớp 5.',
      'Tra cứu nội dung chương trình.',
      'Tra cứu yêu cầu cần đạt.',
      'Khám phá các thành phần năng lực tin học.',
      'So sánh sự phát triển chương trình giữa các khối lớp.',
    ],
    ctaLabel: 'KHÁM PHÁ CHƯƠNG TRÌNH TIN HỌC',
    relatedModules: ['04', '05', '06', '07'],
  },
  {
    id: 'cong-nghe',
    code: 'MÔN HỌC 02 · CẤP TIỂU HỌC',
    title: 'CHƯƠNG TRÌNH CÔNG NGHỆ',
    scopeLabel: 'CTGDPT 2018 · Lớp 3, Lớp 4, Lớp 5',
    imagePlaceholderTitle: 'Khung chờ bổ sung hình ảnh thực tế',
    imagePlaceholderCaption: 'Tư liệu tiết học Công nghệ cấp tiểu học — Sẽ cập nhật ảnh chụp thực tế.',
    items: [
      'Phạm vi lớp 3, lớp 4 và lớp 5.',
      'Tra cứu nội dung chương trình.',
      'Tra cứu yêu cầu cần đạt.',
      'Khám phá các thành phần năng lực công nghệ.',
      'So sánh sự phát triển chương trình giữa các khối lớp.',
    ],
    ctaLabel: 'KHÁM PHÁ CHƯƠNG TRÌNH CÔNG NGHỆ',
    relatedModules: ['04', '05', '06', '07'],
  },
];

export const RESEARCH_STEPS: ResearchStep[] = [
  {
    number: '01',
    title: 'Thu thập và chuẩn hóa tài liệu chính thức.',
    phase: 'Chuẩn bị nguồn dữ liệu',
  },
  {
    number: '02',
    title: 'Xây dựng trợ lý AI truy vấn tài liệu.',
    phase: 'Thiết kế hệ thống truy vấn',
  },
  {
    number: '03',
    title: 'Xây dựng bộ 20 câu hỏi kiểm thử và đáp án chuẩn.',
    phase: 'Thiết lập tiêu chuẩn đánh giá',
  },
  {
    number: '04',
    title: 'Kiểm thử và đánh giá trợ lý AI phiên bản V1.',
    phase: 'Đo lường phiên bản đầu tiên',
  },
  {
    number: '05',
    title: 'Điều chỉnh prompt và cấu trúc nguồn tài liệu.',
    phase: 'Tối ưu hóa mô hình truy xuất',
  },
  {
    number: '06',
    title: 'Kiểm thử phiên bản V2, so sánh và phân tích kết quả.',
    phase: 'Đối chiếu & tổng kết khoa học',
  },
];

export const ECOSYSTEM_GROUPS: {
  id: ModuleGroupId;
  code: string;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'portal-ai',
    code: 'NHÓM I',
    title: 'Cổng thông tin, Trợ lý AI & Kho tài liệu',
    subtitle: 'Tiếp nhận nhu cầu tra cứu, cung cấp giao diện hỏi đáp và lưu trữ văn bản gốc.',
  },
  {
    id: 'curriculum-analysis',
    code: 'NHÓM II',
    title: 'Phân tích & Đối chiếu Chương trình 2018',
    subtitle: 'Hệ thống hóa cấu trúc nội dung, yêu cầu cần đạt và phát triển năng lực lớp 3–5.',
  },
  {
    id: 'testing-reporting',
    code: 'NHÓM III',
    title: 'Đánh giá trợ lý AI & Báo cáo Nghiên cứu',
    subtitle: 'Tổ chức bộ câu hỏi chuẩn, đánh giá chất lượng câu trả lời V1/V2 và tổng hợp kết quả.',
  },
];

export const ECOSYSTEM_MODULES: EcosystemModule[] = [
  {
    id: '01',
    number: '01',
    name: 'Trang chủ',
    group: 'portal-ai',
    groupTitle: 'Cổng thông tin, Trợ lý AI & Kho tài liệu',
    iconKey: 'home',
    description:
      'Điểm truy cập trung tâm giới thiệu đề tài, phạm vi nghiên cứu CTGDPT 2018 và kiến trúc tổng thể 12 phân hệ.',
    status: 'active',
    plannedScope: 'Đã hoàn thiện trong giai đoạn 1 với cấu trúc điều hướng mở rộng cho toàn hệ thống.',
  },
  {
    id: '02',
    number: '02',
    name: 'Trợ lý AI',
    group: 'portal-ai',
    groupTitle: 'Cổng thông tin, Trợ lý AI & Kho tài liệu',
    iconKey: 'bot',
    description:
      'Không gian truy vấn và phân tích CTGDPT 2018 môn Tin học và Công nghệ tiểu học qua NotebookLM (V1, V2, V3) kèm ngân hàng câu hỏi mẫu.',
    status: 'active',
    plannedScope: 'Đã hoàn thiện: kết nối cấu hình NotebookLM V1/V2/V3, 04 nhóm câu hỏi gợi ý và sơ đồ quá trình cải tiến.',
  },
  {
    id: '03',
    number: '03',
    name: 'Kho tài liệu số',
    group: 'portal-ai',
    groupTitle: 'Cổng thông tin, Trợ lý AI & Kho tài liệu',
    iconKey: 'library',
    description:
      'Lưu trữ có cấu trúc 03 văn bản Chương trình giáo dục phổ thông 2018 bản gốc phục vụ đọc trực tuyến, tra cứu nhanh và trích xuất.',
    status: 'active',
    plannedScope: 'Đã hoàn thiện: tích hợp 03 file PDF chính thức (196 trang), trích xuất trang bìa thật, trình đọc PDF và truy cập nhanh theo nội dung.',
  },
  {
    id: '04',
    number: '04',
    name: 'Bản đồ chương trình',
    group: 'curriculum-analysis',
    groupTitle: 'Phân tích & Đối chiếu Chương trình 2018',
    iconKey: 'map',
    description:
      'Trực quan hóa cấu trúc tổng thể và tiến trình phát triển môn Tin học và Công nghệ xuyên suốt lớp 3, lớp 4 và lớp 5.',
    status: 'active',
    plannedScope:
      'Đã hoàn thiện: sơ đồ tiến trình Lớp 3–5 cho môn Tin học (TL02) và Công nghệ (TL03), lọc theo chủ đề, phóng to/toàn màn hình, tách bạch nguyên văn – phân tích và mở trực tiếp trang PDF gốc.',
  },
  {
    id: '05',
    number: '05',
    name: 'Tra cứu yêu cầu cần đạt',
    group: 'curriculum-analysis',
    groupTitle: 'Phân tích & Đối chiếu Chương trình 2018',
    iconKey: 'checklist',
    description:
      'Tìm kiếm và lọc chi tiết nguyên văn yêu cầu cần đạt theo từ khóa tiếng Việt, môn học, khối lớp và chủ đề giảng dạy.',
    status: 'active',
    plannedScope:
      'Đã hoàn thiện: tra cứu 165 yêu cầu cần đạt (TL02, TL03), tìm kiếm có dấu/không dấu, làm nổi bật từ khóa, sao chép kèm nguồn, mở trang PDF gốc và xuất CSV tiếng Việt.',
  },
  {
    id: '06',
    number: '06',
    name: 'So sánh chương trình',
    group: 'curriculum-analysis',
    groupTitle: 'Phân tích & Đối chiếu Chương trình 2018',
    iconKey: 'compare',
    description:
      'Đối chiếu sự phát triển mức độ yêu cầu và nội dung kiến thức giữa các khối lớp 3, 4 và 5.',
    status: 'developing',
    plannedScope: 'Phân tích tính kế thừa, đồng tâm và phát triển theo chiều dọc của chương trình.',
  },
  {
    id: '07',
    number: '07',
    name: 'Phân tích năng lực',
    group: 'curriculum-analysis',
    groupTitle: 'Phân tích & Đối chiếu Chương trình 2018',
    iconKey: 'compass',
    description:
      'Hệ thống hóa các thành phần năng lực tin học và năng lực công nghệ đặc thù ở cấp tiểu học.',
    status: 'developing',
    plannedScope: 'Liên kết biểu hiện năng lực cụ thể với từng mạch nội dung chương trình.',
  },
  {
    id: '08',
    number: '08',
    name: 'Bộ câu hỏi kiểm thử',
    group: 'testing-reporting',
    groupTitle: 'Đánh giá trợ lý AI & Báo cáo Nghiên cứu',
    iconKey: 'help',
    description:
      'Quản lý hệ thống 20 câu hỏi kiểm thử chuẩn hóa kèm đáp án đối chiếu từ văn bản chính thức.',
    status: 'developing',
    plannedScope: 'Làm bộ thước đo chuẩn phục vụ đánh giá độ chính xác của trợ lý AI.',
  },
  {
    id: '09',
    number: '09',
    name: 'Đánh giá trợ lý AI',
    group: 'testing-reporting',
    groupTitle: 'Đánh giá trợ lý AI & Báo cáo Nghiên cứu',
    iconKey: 'shield',
    description:
      'Kiểm thử câu trả lời của trợ lý AI, đối chiếu với đáp án chuẩn để đánh giá độ chính xác, độ đầy đủ, chất lượng dẫn nguồn và phát hiện nội dung suy diễn.',
    details: [
      'Kiểm thử câu trả lời của trợ lý AI.',
      'Đối chiếu câu trả lời AI với đáp án chuẩn.',
      'Đánh giá độ chính xác.',
      'Đánh giá độ đầy đủ.',
      'Đánh giá chất lượng dẫn nguồn.',
      'Phát hiện lỗi suy diễn hoặc nội dung không có căn cứ.',
      'So sánh chất lượng trợ lý AI trước và sau khi cải tiến.',
    ],
    status: 'developing',
    plannedScope: 'Triển khai đánh giá đối chứng chất lượng câu trả lời giữa phiên bản V1 và V2.',
  },
  {
    id: '10',
    number: '10',
    name: 'Dashboard phân tích kết quả',
    group: 'testing-reporting',
    groupTitle: 'Đánh giá trợ lý AI & Báo cáo Nghiên cứu',
    iconKey: 'chart',
    description:
      'Tổng hợp tiến trình phát triển V1–UED AI, biểu đồ đối chứng NotebookLM V2–V3 (75% → 82.5%), kết quả UED AI (92,5%) và tài liệu minh chứng.',
    status: 'active',
    plannedScope:
      'Đã hoàn thiện: trình bày quá trình phát triển, kết quả thực nghiệm NotebookLM V2–V3 và Trợ lý UED AI, kết luận nghiên cứu và 03 nhóm minh chứng.',
  },
  {
    id: '11',
    number: '11',
    name: 'Nhật ký nghiên cứu AI',
    group: 'testing-reporting',
    groupTitle: 'Đánh giá trợ lý AI & Báo cáo Nghiên cứu',
    iconKey: 'journal',
    description:
      'Ghi nhận quá trình điều chỉnh prompt, tinh chỉnh cấu trúc tài liệu và các thay đổi giữa từng đợt thử nghiệm.',
    status: 'developing',
    plannedScope: 'Đảm bảo tính minh bạch và khả năng tái lập trong nghiên cứu học phần.',
  },
  {
    id: '12',
    number: '12',
    name: 'Báo cáo nghiên cứu',
    group: 'testing-reporting',
    groupTitle: 'Đánh giá trợ lý AI & Báo cáo Nghiên cứu',
    iconKey: 'file',
    description:
      'Tổng hợp kết quả nghiên cứu học phần, thảo luận khoa học và kiến nghị sư phạm.',
    status: 'developing',
    plannedScope: 'Xuất bản nội dung tổng kết sau khi hoàn tất toàn bộ 6 bước quy trình.',
  },
];

export const RESEARCHER_FIELDS: ResearcherField[] = [
  { label: 'Họ và tên', value: 'Mạc Thị Kim Oanh', isPlaceholder: false },
  { label: 'Mã sinh viên', value: '3220223045', isPlaceholder: false },
  { label: 'Lớp', value: '23STC', isPlaceholder: false },
  { label: 'Khoa', value: 'Giáo dục Tiểu học – Mầm non', isPlaceholder: false },
  {
    label: 'Trường',
    value: 'Trường Đại học Sư phạm – Đại học Đà Nẵng',
    isPlaceholder: false,
  },
  {
    label: 'Giảng viên hướng dẫn',
    value: 'TS. Võ Thị Bích Thủy',
    isPlaceholder: false,
  },
];
