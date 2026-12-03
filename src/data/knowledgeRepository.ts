export type DocumentCode = 'TL01' | 'TL02' | 'TL03';

export type GradeScope = 'Tiểu học' | 'Lớp 3' | 'Lớp 4' | 'Lớp 5';

export type ContentAnchorCategory =
  | 'muc-tieu'
  | 'pham-chat-nang-luc'
  | 'ke-hoach-giao-duc'
  | 'noi-dung-lop'
  | 'phuong-phap'
  | 'danh-gia';

export interface ContentQuickAnchor {
  id: string;
  documentCode: DocumentCode;
  label: string;
  pageRangeLabel: string;
  startPage: number;
  endPage: number;
  category: ContentAnchorCategory;
  grades: GradeScope[];
}

export interface KnowledgeDocument {
  code: DocumentCode;
  slug: string;
  title: string;
  shortTitle: string;
  subjectTag: string;
  issuingAuthority: string;
  legalDocument: string;
  issuedDate: string;
  version: string;
  pageCount: number;
  format: 'PDF';
  researchScope: string;
  targetGrades: GradeScope[];
  description: string;
  fileUrl: string;
  downloadFileName: string;
  citationText: string;
  quickAnchors: ContentQuickAnchor[];
}

export interface RepositoryStatItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface SharedKnowledgeIndex {
  version: string;
  totalDocuments: number;
  totalPages: number;
  researchGrades: GradeScope[];
  documents: KnowledgeDocument[];
  allAnchors: ContentQuickAnchor[];
}

export const REPOSITORY_HEADER = {
  kicker: 'PHÂN HỆ 03 · THƯ VIỆN VĂN BẢN CHÍNH THỨC',
  title: 'KHO TÀI LIỆU SỐ',
  description:
    'Nguồn tri thức chính thức phục vụ truy vấn, phân tích và nghiên cứu chương trình giáo dục phổ thông.',
} as const;

export const REPOSITORY_STATS: RepositoryStatItem[] = [
  {
    id: 'stat-docs',
    value: '03',
    label: 'Tài liệu chính thức',
    sublabel: 'Thông tư số 32/2018/TT-BGDĐT',
  },
  {
    id: 'stat-pages',
    value: '196',
    label: 'Trang tài liệu',
    sublabel: '53 + 85 + 58 trang bản gốc',
  },
  {
    id: 'stat-grades',
    value: '03',
    label: 'Khối lớp nghiên cứu',
    sublabel: 'Lớp 3, Lớp 4 và Lớp 5 tiểu học',
  },
];

export const REPOSITORY_ACADEMIC_NOTICE =
  'Kho tài liệu sử dụng các văn bản chương trình giáo dục phổ thông bản gốc ban hành năm 2018. Phạm vi nghiên cứu tập trung vào môn Tin học và Công nghệ cấp tiểu học. Các văn bản sửa đổi, bổ sung chưa được tích hợp trong phiên bản nghiên cứu này.';

export const KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  {
    code: 'TL01',
    slug: 'chuong-trinh-tong-the-2018',
    title: 'TL01 – Chương trình giáo dục phổ thông – Chương trình tổng thể',
    shortTitle: 'Chương trình giáo dục phổ thông – Chương trình tổng thể',
    subjectTag: 'KHUNG CHƯƠNG TRÌNH TỔNG THỂ',
    issuingAuthority: 'Bộ Giáo dục và Đào tạo',
    legalDocument: 'Thông tư số 32/2018/TT-BGDĐT',
    issuedDate: '26/12/2018',
    version: 'Bản gốc năm 2018',
    pageCount: 53,
    format: 'PDF',
    researchScope: 'Cấp tiểu học',
    targetGrades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    description:
      'Cung cấp khung chương trình, mục tiêu giáo dục, yêu cầu cần đạt về phẩm chất và năng lực, kế hoạch giáo dục, định hướng nội dung, phương pháp và đánh giá.',
    fileUrl: '/assets/aistudio/TL01--Ch__ng_tr_nh_T_ng_Th__39adf9ca.pdf',
    downloadFileName: 'TL01-Chuong-trinh-GDPT-2018-Tong-the.pdf',
    citationText:
      'Bộ Giáo dục và Đào tạo (2018). Chương trình giáo dục phổ thông – Chương trình tổng thể (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26 tháng 12 năm 2018 của Bộ trưởng Bộ Giáo dục và Đào tạo). Hà Nội.',
    quickAnchors: [
      {
        id: 'tl01-muc-tieu-tieu-hoc',
        documentCode: 'TL01',
        label: 'Mục tiêu cấp tiểu học',
        pageRangeLabel: 'Trang 6',
        startPage: 6,
        endPage: 6,
        category: 'muc-tieu',
        grades: ['Tiểu học'],
      },
      {
        id: 'tl01-pham-chat-nang-luc',
        documentCode: 'TL01',
        label: 'Phẩm chất và năng lực',
        pageRangeLabel: 'Trang 7',
        startPage: 7,
        endPage: 7,
        category: 'pham-chat-nang-luc',
        grades: ['Tiểu học'],
      },
      {
        id: 'tl01-ke-hoach-giao-duc',
        documentCode: 'TL01',
        label: 'Kế hoạch giáo dục cấp tiểu học',
        pageRangeLabel: 'Trang 8–9',
        startPage: 8,
        endPage: 9,
        category: 'ke-hoach-giao-duc',
        grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
      },
      {
        id: 'tl01-phuong-phap-danh-gia',
        documentCode: 'TL01',
        label: 'Phương pháp và đánh giá giáo dục',
        pageRangeLabel: 'Trang 32',
        startPage: 32,
        endPage: 32,
        category: 'phuong-phap',
        grades: ['Tiểu học'],
      },
    ],
  },
  {
    code: 'TL02',
    slug: 'chuong-trinh-mon-tin-hoc-2018',
    title: 'TL02 – Chương trình giáo dục phổ thông môn Tin học',
    shortTitle: 'Chương trình giáo dục phổ thông môn Tin học',
    subjectTag: 'MÔN TIN HỌC · LỚP 3–5',
    issuingAuthority: 'Bộ Giáo dục và Đào tạo',
    legalDocument: 'Thông tư số 32/2018/TT-BGDĐT',
    issuedDate: '26/12/2018',
    version: 'Bản gốc năm 2018',
    pageCount: 85,
    format: 'PDF',
    researchScope: 'Lớp 3, lớp 4, lớp 5',
    targetGrades: ['Lớp 3', 'Lớp 4', 'Lớp 5'],
    description:
      'Cung cấp mục tiêu, yêu cầu cần đạt, năng lực tin học, nội dung giáo dục, phương pháp giáo dục và đánh giá kết quả giáo dục môn Tin học.',
    fileUrl: '/assets/aistudio/TL02_-Ch__ng_tr_nh_GDPT_m_n_Tin_H_c_0cde1d10.pdf',
    downloadFileName: 'TL02-Chuong-trinh-GDPT-2018-Mon-Tin-hoc.pdf',
    citationText:
      'Bộ Giáo dục và Đào tạo (2018). Chương trình giáo dục phổ thông môn Tin học (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26 tháng 12 năm 2018 của Bộ trưởng Bộ Giáo dục và Đào tạo). Hà Nội.',
    quickAnchors: [
      {
        id: 'tl02-muc-tieu-tieu-hoc',
        documentCode: 'TL02',
        label: 'Mục tiêu cấp tiểu học',
        pageRangeLabel: 'Trang 7',
        startPage: 7,
        endPage: 7,
        category: 'muc-tieu',
        grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
      },
      {
        id: 'tl02-nang-luc-tin-hoc',
        documentCode: 'TL02',
        label: 'Năng lực tin học cấp tiểu học',
        pageRangeLabel: 'Trang 8–10',
        startPage: 8,
        endPage: 10,
        category: 'pham-chat-nang-luc',
        grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
      },
      {
        id: 'tl02-noi-dung-lop-3',
        documentCode: 'TL02',
        label: 'Nội dung lớp 3',
        pageRangeLabel: 'Trang 18–21',
        startPage: 18,
        endPage: 21,
        category: 'noi-dung-lop',
        grades: ['Lớp 3'],
      },
      {
        id: 'tl02-noi-dung-lop-4',
        documentCode: 'TL02',
        label: 'Nội dung lớp 4',
        pageRangeLabel: 'Trang 22–24',
        startPage: 22,
        endPage: 24,
        category: 'noi-dung-lop',
        grades: ['Lớp 4'],
      },
      {
        id: 'tl02-noi-dung-lop-5',
        documentCode: 'TL02',
        label: 'Nội dung lớp 5',
        pageRangeLabel: 'Trang 25–28',
        startPage: 25,
        endPage: 28,
        category: 'noi-dung-lop',
        grades: ['Lớp 5'],
      },
      {
        id: 'tl02-phuong-phap-giao-duc',
        documentCode: 'TL02',
        label: 'Phương pháp giáo dục',
        pageRangeLabel: 'Trang 63',
        startPage: 63,
        endPage: 63,
        category: 'phuong-phap',
        grades: ['Tiểu học'],
      },
      {
        id: 'tl02-danh-gia-ket-qua',
        documentCode: 'TL02',
        label: 'Đánh giá kết quả giáo dục',
        pageRangeLabel: 'Trang 65',
        startPage: 65,
        endPage: 65,
        category: 'danh-gia',
        grades: ['Tiểu học'],
      },
    ],
  },
  {
    code: 'TL03',
    slug: 'chuong-trinh-mon-cong-nghe-2018',
    title: 'TL03 – Chương trình giáo dục phổ thông môn Công nghệ',
    shortTitle: 'Chương trình giáo dục phổ thông môn Công nghệ',
    subjectTag: 'MÔN CÔNG NGHỆ · LỚP 3–5',
    issuingAuthority: 'Bộ Giáo dục và Đào tạo',
    legalDocument: 'Thông tư số 32/2018/TT-BGDĐT',
    issuedDate: '26/12/2018',
    version: 'Bản gốc năm 2018',
    pageCount: 58,
    format: 'PDF',
    researchScope: 'Lớp 3, lớp 4, lớp 5',
    targetGrades: ['Lớp 3', 'Lớp 4', 'Lớp 5'],
    description:
      'Cung cấp mục tiêu, yêu cầu cần đạt, năng lực công nghệ, nội dung giáo dục, phương pháp giáo dục và đánh giá kết quả giáo dục môn Công nghệ.',
    fileUrl: '/assets/aistudio/TL03-_Ch__ng_tr_nh_GDPT_m_n_C_ng_Ngh__8203157e.pdf',
    downloadFileName: 'TL03-Chuong-trinh-GDPT-2018-Mon-Cong-nghe.pdf',
    citationText:
      'Bộ Giáo dục và Đào tạo (2018). Chương trình giáo dục phổ thông môn Công nghệ (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26 tháng 12 năm 2018 của Bộ trưởng Bộ Giáo dục và Đào tạo). Hà Nội.',
    quickAnchors: [
      {
        id: 'tl03-muc-tieu-tieu-hoc',
        documentCode: 'TL03',
        label: 'Mục tiêu cấp tiểu học',
        pageRangeLabel: 'Trang 5',
        startPage: 5,
        endPage: 5,
        category: 'muc-tieu',
        grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
      },
      {
        id: 'tl03-nang-luc-cong-nghe',
        documentCode: 'TL03',
        label: 'Năng lực công nghệ cấp tiểu học',
        pageRangeLabel: 'Trang 6–9',
        startPage: 6,
        endPage: 9,
        category: 'pham-chat-nang-luc',
        grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
      },
      {
        id: 'tl03-noi-dung-lop-3',
        documentCode: 'TL03',
        label: 'Nội dung lớp 3',
        pageRangeLabel: 'Trang 11–12',
        startPage: 11,
        endPage: 12,
        category: 'noi-dung-lop',
        grades: ['Lớp 3'],
      },
      {
        id: 'tl03-noi-dung-lop-4',
        documentCode: 'TL03',
        label: 'Nội dung lớp 4',
        pageRangeLabel: 'Trang 13',
        startPage: 13,
        endPage: 13,
        category: 'noi-dung-lop',
        grades: ['Lớp 4'],
      },
      {
        id: 'tl03-noi-dung-lop-5',
        documentCode: 'TL03',
        label: 'Nội dung lớp 5',
        pageRangeLabel: 'Trang 14–16',
        startPage: 14,
        endPage: 16,
        category: 'noi-dung-lop',
        grades: ['Lớp 5'],
      },
      {
        id: 'tl03-phuong-phap-giao-duc',
        documentCode: 'TL03',
        label: 'Phương pháp giáo dục',
        pageRangeLabel: 'Trang 48',
        startPage: 48,
        endPage: 48,
        category: 'phuong-phap',
        grades: ['Tiểu học'],
      },
      {
        id: 'tl03-danh-gia-ket-qua',
        documentCode: 'TL03',
        label: 'Đánh giá kết quả giáo dục',
        pageRangeLabel: 'Trang 50',
        startPage: 50,
        endPage: 50,
        category: 'danh-gia',
        grades: ['Tiểu học'],
      },
    ],
  },
];

export const SHARED_KNOWLEDGE_INDEX: SharedKnowledgeIndex = {
  version: '2018-original-v1',
  totalDocuments: KNOWLEDGE_DOCUMENTS.length,
  totalPages: KNOWLEDGE_DOCUMENTS.reduce((sum, doc) => sum + doc.pageCount, 0),
  researchGrades: ['Lớp 3', 'Lớp 4', 'Lớp 5'],
  documents: KNOWLEDGE_DOCUMENTS,
  allAnchors: KNOWLEDGE_DOCUMENTS.flatMap((doc) => doc.quickAnchors),
};

export function getDocumentByCode(code: DocumentCode): KnowledgeDocument | undefined {
  return KNOWLEDGE_DOCUMENTS.find((doc) => doc.code === code);
}

export function getAllQuickAnchors(): ContentQuickAnchor[] {
  return SHARED_KNOWLEDGE_INDEX.allAnchors;
}

export function getAnchorsByGrade(grade: GradeScope): ContentQuickAnchor[] {
  return SHARED_KNOWLEDGE_INDEX.allAnchors.filter((anchor) =>
    anchor.grades.includes(grade)
  );
}

export function searchKnowledgeDocuments(rawQuery: string): KnowledgeDocument[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return KNOWLEDGE_DOCUMENTS;

  return KNOWLEDGE_DOCUMENTS.filter((doc) => {
    const haystack = [
      doc.code,
      doc.title,
      doc.shortTitle,
      doc.subjectTag,
      doc.issuingAuthority,
      doc.legalDocument,
      doc.researchScope,
      doc.description,
      ...doc.quickAnchors.map((a) => `${a.label} ${a.pageRangeLabel}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}
