import { CurriculumSubjectId, PrimaryGrade } from './curriculumMapData';
import type { PdfQuickAnchor } from '../components/PdfReaderModal';

export interface TextbookItem {
  id: string;
  subjectId: CurriculumSubjectId;
  grade: PrimaryGrade;
  code: string;
  title: string;
  shortTitle: string;
  series: string;
  publisher: string;
  legalDocument: string;
  sampleNotice: string;
  pageCount: number;
  fileUrl: string;
  downloadFileName: string;
  quickAnchors: PdfQuickAnchor[];
}

export const TEXTBOOKS: TextbookItem[] = [
  {
    id: 'sgk-tin-hoc-3',
    subjectId: 'tin-hoc',
    grade: 3,
    code: 'SGK Tin học 3',
    title: 'Tin học 3',
    shortTitle: 'Sách giáo khoa Tin học 3 – Kết nối tri thức với cuộc sống',
    series: 'Kết nối tri thức với cuộc sống',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam',
    legalDocument: 'Bộ sách Kết nối tri thức với cuộc sống · NXB Giáo dục Việt Nam',
    sampleNotice: 'Bản đọc thử',
    pageCount: 40,
    fileUrl: '/assets/aistudio/SGK_Tin_h_c_3-mau_822f3239.pdf',
    downloadFileName: 'SGK_Tin_hoc_3_Ban_doc_thu.pdf',
    quickAnchors: [
      { id: 'th3-cover', label: 'Trang bìa & Lời nói đầu', pageRangeLabel: 'Tr. 1–4', startPage: 1, endPage: 4 },
      { id: 'th3-toc', label: 'Mục lục sách', pageRangeLabel: 'Tr. 5', startPage: 5, endPage: 5 },
      { id: 'th3-b1', label: 'Bài 1: Thông tin và quyết định', pageRangeLabel: 'Tr. 6–9', startPage: 6, endPage: 9 },
      { id: 'th3-b2', label: 'Bài 2: Xử lí thông tin', pageRangeLabel: 'Tr. 10–13', startPage: 10, endPage: 13 },
      { id: 'th3-b3', label: 'Bài 3: Máy tính và em', pageRangeLabel: 'Tr. 14–18', startPage: 14, endPage: 18 },
      { id: 'th3-b4', label: 'Bài 4: Làm việc với máy tính', pageRangeLabel: 'Tr. 19–25', startPage: 19, endPage: 25 },
      { id: 'th3-b5', label: 'Bài 5: Sử dụng bàn phím', pageRangeLabel: 'Tr. 26–30', startPage: 26, endPage: 30 },
      { id: 'th3-b6', label: 'Bài 6: Khám phá thông tin trên Internet', pageRangeLabel: 'Tr. 31–34', startPage: 31, endPage: 34 },
      { id: 'th3-b7', label: 'Bài 7: Sắp xếp để dễ tìm', pageRangeLabel: 'Tr. 35–38', startPage: 35, endPage: 38 },
      { id: 'th3-b8', label: 'Bài 8: Làm quen với thư mục', pageRangeLabel: 'Tr. 39–40', startPage: 39, endPage: 40 },
    ],
  },
  {
    id: 'sgk-tin-hoc-4',
    subjectId: 'tin-hoc',
    grade: 4,
    code: 'SGK Tin học 4',
    title: 'Tin học 4',
    shortTitle: 'Sách giáo khoa Tin học 4 – Kết nối tri thức với cuộc sống',
    series: 'Kết nối tri thức với cuộc sống',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam',
    legalDocument: 'Bộ sách Kết nối tri thức với cuộc sống · NXB Giáo dục Việt Nam',
    sampleNotice: 'Bản đọc thử',
    pageCount: 40,
    fileUrl: '/assets/aistudio/SGK_Tin_h_c_4-mau_bdc5d85b.pdf',
    downloadFileName: 'SGK_Tin_hoc_4_Ban_doc_thu.pdf',
    quickAnchors: [
      { id: 'th4-cover', label: 'Trang bìa & Lời nói đầu', pageRangeLabel: 'Tr. 1–5', startPage: 1, endPage: 5 },
      { id: 'th4-toc', label: 'Mục lục sách', pageRangeLabel: 'Tr. 6', startPage: 6, endPage: 6 },
      { id: 'th4-b1', label: 'Bài 1: Phần cứng và phần mềm', pageRangeLabel: 'Tr. 7–11', startPage: 7, endPage: 11 },
      { id: 'th4-b2', label: 'Bài 2: Gõ bàn phím đúng cách', pageRangeLabel: 'Tr. 12–15', startPage: 12, endPage: 15 },
      { id: 'th4-b3', label: 'Bài 3: Thông tin trên trang web', pageRangeLabel: 'Tr. 16–19', startPage: 16, endPage: 19 },
      { id: 'th4-b4', label: 'Bài 4: Tìm kiếm thông tin trên Internet', pageRangeLabel: 'Tr. 20–23', startPage: 20, endPage: 23 },
      { id: 'th4-b5', label: 'Bài 5: Thao tác với thư mục, tệp', pageRangeLabel: 'Tr. 24–28', startPage: 24, endPage: 28 },
      { id: 'th4-b6', label: 'Bài 6: Sử dụng phần mềm khi được phép', pageRangeLabel: 'Tr. 29–31', startPage: 29, endPage: 31 },
      { id: 'th4-b7', label: 'Bài 7: Tạo bài trình chiếu', pageRangeLabel: 'Tr. 32–35', startPage: 32, endPage: 35 },
      { id: 'th4-b8', label: 'Bài 8: Định dạng văn bản trên trang chiếu', pageRangeLabel: 'Tr. 36–40', startPage: 36, endPage: 40 },
    ],
  },
  {
    id: 'sgk-tin-hoc-5',
    subjectId: 'tin-hoc',
    grade: 5,
    code: 'SGK Tin học 5',
    title: 'Tin học 5',
    shortTitle: 'Sách giáo khoa Tin học 5 – Kết nối tri thức với cuộc sống',
    series: 'Kết nối tri thức với cuộc sống',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam',
    legalDocument: 'Bộ sách Kết nối tri thức với cuộc sống · NXB Giáo dục Việt Nam',
    sampleNotice: 'Bản đọc thử',
    pageCount: 44,
    fileUrl: '/assets/aistudio/SGK_Tin_h_c_5-mau_d8ce14f6.pdf',
    downloadFileName: 'SGK_Tin_hoc_5_Ban_doc_thu.pdf',
    quickAnchors: [
      { id: 'th5-cover', label: 'Trang bìa & Lời nói đầu', pageRangeLabel: 'Tr. 1–5', startPage: 1, endPage: 5 },
      { id: 'th5-toc', label: 'Mục lục sách', pageRangeLabel: 'Tr. 6', startPage: 6, endPage: 6 },
      { id: 'th5-b1', label: 'Bài 1: Em có thể làm gì với máy tính?', pageRangeLabel: 'Tr. 7–9', startPage: 7, endPage: 9 },
      { id: 'th5-b2', label: 'Bài 2: Tìm kiếm thông tin trên website', pageRangeLabel: 'Tr. 10–15', startPage: 10, endPage: 15 },
      { id: 'th5-b3', label: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề', pageRangeLabel: 'Tr. 16–20', startPage: 16, endPage: 20 },
      { id: 'th5-b4', label: 'Bài 4: Cây thư mục', pageRangeLabel: 'Tr. 21–25', startPage: 21, endPage: 25 },
      { id: 'th5-b5', label: 'Bài 5: Bản quyền nội dung thông tin', pageRangeLabel: 'Tr. 26–30', startPage: 26, endPage: 30 },
      { id: 'th5-b6', label: 'Bài 6: Chỉnh sửa văn bản', pageRangeLabel: 'Tr. 31–35', startPage: 31, endPage: 35 },
      { id: 'th5-b7', label: 'Bài 7: Định dạng kí tự', pageRangeLabel: 'Tr. 36–38', startPage: 36, endPage: 38 },
      { id: 'th5-b8a', label: 'Bài 8A: Thực hành tạo thiệp chúc mừng', pageRangeLabel: 'Tr. 39–44', startPage: 39, endPage: 44 },
    ],
  },
  {
    id: 'sgk-cong-nghe-3',
    subjectId: 'cong-nghe',
    grade: 3,
    code: 'SGK Công nghệ 3',
    title: 'Công nghệ 3',
    shortTitle: 'Sách giáo khoa Công nghệ 3 – Kết nối tri thức với cuộc sống',
    series: 'Kết nối tri thức với cuộc sống',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam',
    legalDocument: 'Bộ sách Kết nối tri thức với cuộc sống · NXB Giáo dục Việt Nam',
    sampleNotice: 'Bản đọc thử',
    pageCount: 34,
    fileUrl: '/assets/aistudio/SGK_C_ng_ngh__3-mau_1404f903.pdf',
    downloadFileName: 'SGK_Cong_nghe_3_Ban_doc_thu.pdf',
    quickAnchors: [
      { id: 'cn3-cover', label: 'Trang bìa & Lời nói đầu', pageRangeLabel: 'Tr. 1–5', startPage: 1, endPage: 5 },
      { id: 'cn3-toc', label: 'Mục lục sách', pageRangeLabel: 'Tr. 6–7', startPage: 6, endPage: 7 },
      { id: 'cn3-b1', label: 'Bài 1: Tự nhiên và công nghệ', pageRangeLabel: 'Tr. 8–10', startPage: 8, endPage: 10 },
      { id: 'cn3-b2', label: 'Bài 2: Sử dụng đèn học', pageRangeLabel: 'Tr. 11–14', startPage: 11, endPage: 14 },
      { id: 'cn3-b3', label: 'Bài 3: Sử dụng quạt điện', pageRangeLabel: 'Tr. 15–19', startPage: 15, endPage: 19 },
      { id: 'cn3-b4', label: 'Bài 4: Sử dụng máy thu thanh', pageRangeLabel: 'Tr. 20–24', startPage: 20, endPage: 24 },
      { id: 'cn3-b5', label: 'Bài 5: Sử dụng máy thu hình', pageRangeLabel: 'Tr. 25–29', startPage: 25, endPage: 29 },
      { id: 'cn3-b6', label: 'Bài 6: An toàn với môi trường công nghệ trong gia đình', pageRangeLabel: 'Tr. 30–34', startPage: 30, endPage: 34 },
    ],
  },
  {
    id: 'sgk-cong-nghe-4',
    subjectId: 'cong-nghe',
    grade: 4,
    code: 'SGK Công nghệ 4',
    title: 'Công nghệ 4',
    shortTitle: 'Sách giáo khoa Công nghệ 4 – Kết nối tri thức với cuộc sống',
    series: 'Kết nối tri thức với cuộc sống',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam',
    legalDocument: 'Bộ sách Kết nối tri thức với cuộc sống · NXB Giáo dục Việt Nam',
    sampleNotice: 'Bản đọc thử',
    pageCount: 34,
    fileUrl: '/assets/aistudio/SGK_C_ng_ngh__4-mau_7021059a.pdf',
    downloadFileName: 'SGK_Cong_nghe_4_Ban_doc_thu.pdf',
    quickAnchors: [
      { id: 'cn4-cover', label: 'Trang bìa & Lời nói đầu', pageRangeLabel: 'Tr. 1–5', startPage: 1, endPage: 5 },
      { id: 'cn4-toc', label: 'Mục lục sách', pageRangeLabel: 'Tr. 6–7', startPage: 6, endPage: 7 },
      { id: 'cn4-b1', label: 'Bài 1: Lợi ích của hoa và cây cảnh đối với đời sống', pageRangeLabel: 'Tr. 8–12', startPage: 8, endPage: 12 },
      { id: 'cn4-b2', label: 'Bài 2: Một số loại hoa phổ biến', pageRangeLabel: 'Tr. 13–18', startPage: 13, endPage: 18 },
      { id: 'cn4-b3', label: 'Bài 3: Một số loại cây cảnh phổ biến', pageRangeLabel: 'Tr. 19–22', startPage: 19, endPage: 22 },
      { id: 'cn4-b4', label: 'Bài 4: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu', pageRangeLabel: 'Tr. 23–25', startPage: 23, endPage: 25 },
      { id: 'cn4-b5', label: 'Bài 5: Gieo hạt và trồng hoa trong chậu', pageRangeLabel: 'Tr. 26–28', startPage: 26, endPage: 28 },
      { id: 'cn4-b6', label: 'Bài 6: Trồng cây cảnh trong chậu', pageRangeLabel: 'Tr. 29–34', startPage: 29, endPage: 34 },
    ],
  },
  {
    id: 'sgk-cong-nghe-5',
    subjectId: 'cong-nghe',
    grade: 5,
    code: 'SGK Công nghệ 5',
    title: 'Công nghệ 5',
    shortTitle: 'Sách giáo khoa Công nghệ 5 – Kết nối tri thức với cuộc sống',
    series: 'Kết nối tri thức với cuộc sống',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam',
    legalDocument: 'Bộ sách Kết nối tri thức với cuộc sống · NXB Giáo dục Việt Nam',
    sampleNotice: 'Bản đọc thử',
    pageCount: 28,
    fileUrl: '/assets/aistudio/SGK_C_ng_ngh__5-mau_0aa7ebe5.pdf',
    downloadFileName: 'SGK_Cong_nghe_5_Ban_doc_thu.pdf',
    quickAnchors: [
      { id: 'cn5-cover', label: 'Trang bìa & Lời nói đầu', pageRangeLabel: 'Tr. 1–5', startPage: 1, endPage: 5 },
      { id: 'cn5-toc', label: 'Mục lục sách', pageRangeLabel: 'Tr. 6–7', startPage: 6, endPage: 7 },
      { id: 'cn5-b1', label: 'Bài 1: Vai trò của công nghệ', pageRangeLabel: 'Tr. 8–10', startPage: 8, endPage: 10 },
      { id: 'cn5-b2', label: 'Bài 2: Nhà sáng chế', pageRangeLabel: 'Tr. 11–15', startPage: 11, endPage: 15 },
      { id: 'cn5-b3', label: 'Bài 3: Tìm hiểu thiết kế', pageRangeLabel: 'Tr. 16–18', startPage: 16, endPage: 18 },
      { id: 'cn5-b4', label: 'Bài 4: Thiết kế sản phẩm', pageRangeLabel: 'Tr. 19–20', startPage: 19, endPage: 20 },
      { id: 'cn5-b5', label: 'Bài 5: Sử dụng điện thoại', pageRangeLabel: 'Tr. 21–28', startPage: 21, endPage: 28 },
    ],
  },
];

export function getTextbookBySubjectAndGrade(
  subjectId: CurriculumSubjectId,
  grade: PrimaryGrade
): TextbookItem | undefined {
  return TEXTBOOKS.find(
    (book) => book.subjectId === subjectId && book.grade === grade
  );
}
