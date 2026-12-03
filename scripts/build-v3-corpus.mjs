import fs from 'node:fs';
import path from 'node:path';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const ROOT_DIR = process.cwd();
const OUTPUT_PATH = path.resolve(ROOT_DIR, 'server', 'data', 'v3Corpus.json');

const SOURCE_PDFS = [
  {
    docCode: 'TL01',
    docTitle: 'Chương trình giáo dục phổ thông – Chương trình tổng thể',
    fileUrl: '/assets/aistudio/TL01--Ch__ng_tr_nh_T_ng_Th__39adf9ca.pdf',
    filePath: path.resolve(
      ROOT_DIR,
      'public/assets/aistudio/TL01--Ch__ng_tr_nh_T_ng_Th__39adf9ca.pdf'
    ),
  },
  {
    docCode: 'TL02',
    docTitle: 'Chương trình giáo dục phổ thông môn Tin học',
    fileUrl: '/assets/aistudio/TL02_-Ch__ng_tr_nh_GDPT_m_n_Tin_H_c_0cde1d10.pdf',
    filePath: path.resolve(
      ROOT_DIR,
      'public/assets/aistudio/TL02_-Ch__ng_tr_nh_GDPT_m_n_Tin_H_c_0cde1d10.pdf'
    ),
  },
  {
    docCode: 'TL03',
    docTitle: 'Chương trình giáo dục phổ thông môn Công nghệ',
    fileUrl: '/assets/aistudio/TL03-_Ch__ng_tr_nh_GDPT_m_n_C_ng_Ngh__8203157e.pdf',
    filePath: path.resolve(
      ROOT_DIR,
      'public/assets/aistudio/TL03-_Ch__ng_tr_nh_GDPT_m_n_C_ng_Ngh__8203157e.pdf'
    ),
  },
];

/**
 * 12 phân vùng dữ liệu có cấu trúc theo phương pháp cải tiến V3
 * (phân chia theo tài liệu, môn học, khối lớp và mục nội dung kèm bảng chỉ mục nguồn).
 */
export const V3_INDEX_DEFINITIONS = [
  {
    v3FileCode: 'V3-01',
    v3FileName: '01_TL01_Quan_diem_Muc_tieu_Ke_hoach_Tieu_hoc.txt',
    docCode: 'TL01',
    subject: 'tong-the',
    subjectLabel: 'Chương trình tổng thể',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[1, 13]],
    sectionTitle: 'Quan điểm, Mục tiêu, Phẩm chất – Năng lực & Kế hoạch giáo dục',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-02',
    v3FileName: '02_TL01_Dinh_huong_Noi_dung_Giao_duc_Tin_Cong_nghe.txt',
    docCode: 'TL01',
    subject: 'tong-the',
    subjectLabel: 'Chương trình tổng thể',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[14, 31]],
    sectionTitle: 'Định hướng nội dung giáo dục (bao gồm Công nghệ và Tin học)',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-03',
    v3FileName: '03_TL01_Phuong_phap_Danh_gia_va_Bieu_dat_Nang_luc.txt',
    docCode: 'TL01',
    subject: 'tong-the',
    subjectLabel: 'Chương trình tổng thể',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[32, 53]],
    sectionTitle: 'Phương pháp, Đánh giá, Giáo dục STEM & Bảng yêu cầu cần đạt phẩm chất, năng lực',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-04',
    v3FileName: '04_TL02_Tin_hoc_Dac_diem_Muc_tieu_Nang_luc.txt',
    docCode: 'TL02',
    subject: 'tin-hoc',
    subjectLabel: 'Tin học',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[1, 13]],
    sectionTitle: 'Đặc điểm, Quan điểm, Mục tiêu & Yêu cầu cần đạt năng lực Tin học',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-05',
    v3FileName: '05_TL02_Tin_hoc_Noi_dung_Khai_quat_Tieu_hoc.txt',
    docCode: 'TL02',
    subject: 'tin-hoc',
    subjectLabel: 'Tin học',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[14, 17]],
    sectionTitle: 'Nội dung khái quát môn Tin học & Kế hoạch mạch kiến thức tiểu học',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-06',
    v3FileName: '06_TL02_Tin_hoc_Lop_3.txt',
    docCode: 'TL02',
    subject: 'tin-hoc',
    subjectLabel: 'Tin học',
    grades: ['Lớp 3'],
    pageRanges: [[18, 21]],
    sectionTitle: 'Yêu cầu cần đạt và Nội dung giáo dục môn Tin học Lớp 3',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-07',
    v3FileName: '07_TL02_Tin_hoc_Lop_4.txt',
    docCode: 'TL02',
    subject: 'tin-hoc',
    subjectLabel: 'Tin học',
    grades: ['Lớp 4'],
    pageRanges: [[22, 24]],
    sectionTitle: 'Yêu cầu cần đạt và Nội dung giáo dục môn Tin học Lớp 4',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-08',
    v3FileName: '08_TL02_Tin_hoc_Lop_5.txt',
    docCode: 'TL02',
    subject: 'tin-hoc',
    subjectLabel: 'Tin học',
    grades: ['Lớp 5'],
    pageRanges: [[25, 28]],
    sectionTitle: 'Yêu cầu cần đạt và Nội dung giáo dục môn Tin học Lớp 5',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-09',
    v3FileName: '09_TL02_Tin_hoc_Phuong_phap_Danh_gia_Thuat_ngu.txt',
    docCode: 'TL02',
    subject: 'tin-hoc',
    subjectLabel: 'Tin học',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[63, 85]],
    sectionTitle: 'Phương pháp giáo dục, Đánh giá kết quả & Giải thích thuật ngữ môn Tin học',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-10',
    v3FileName: '10_TL03_Cong_nghe_Dac_diem_Muc_tieu_Nang_luc.txt',
    docCode: 'TL03',
    subject: 'cong-nghe',
    subjectLabel: 'Công nghệ',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[1, 10]],
    sectionTitle: 'Đặc điểm, Mục tiêu, Năng lực Công nghệ & Nội dung khái quát',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-11',
    v3FileName: '11_TL03_Cong_nghe_Lop_3_4_5.txt',
    docCode: 'TL03',
    subject: 'cong-nghe',
    subjectLabel: 'Công nghệ',
    grades: ['Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[11, 16]],
    sectionTitle: 'Yêu cầu cần đạt và Nội dung giáo dục môn Công nghệ Lớp 3, Lớp 4, Lớp 5',
    inPrimaryScope: true,
  },
  {
    v3FileCode: 'V3-12',
    v3FileName: '12_TL03_Cong_nghe_Phuong_phap_Danh_gia_Thiet_bi.txt',
    docCode: 'TL03',
    subject: 'cong-nghe',
    subjectLabel: 'Công nghệ',
    grades: ['Tiểu học', 'Lớp 3', 'Lớp 4', 'Lớp 5'],
    pageRanges: [[48, 58]],
    sectionTitle: 'Phương pháp, Đánh giá, Giải thích thuật ngữ & Định hướng thiết bị Công nghệ',
    inPrimaryScope: true,
  },
];

function classifyPage(docCode, pageNumber) {
  for (const def of V3_INDEX_DEFINITIONS) {
    if (def.docCode !== docCode) continue;
    const inRange = def.pageRanges.some(([start, end]) => pageNumber >= start && pageNumber <= end);
    if (!inRange) continue;

    // Tinh chỉnh khối lớp chính xác cho TL03 V3-11 theo từng trang
    let pageGrades = [...def.grades];
    let pageSectionTitle = def.sectionTitle;

    if (docCode === 'TL03' && def.v3FileCode === 'V3-11') {
      if (pageNumber === 11) {
        pageGrades = ['Tiểu học', 'Lớp 3'];
        pageSectionTitle = 'Nội dung khái quát tiểu học & Môn Công nghệ Lớp 3';
      } else if (pageNumber === 12) {
        pageGrades = ['Lớp 3'];
        pageSectionTitle = 'Yêu cầu cần đạt và Nội dung giáo dục môn Công nghệ Lớp 3';
      } else if (pageNumber === 13) {
        pageGrades = ['Lớp 4'];
        pageSectionTitle = 'Yêu cầu cần đạt và Nội dung giáo dục môn Công nghệ Lớp 4';
      } else if (pageNumber >= 14 && pageNumber <= 16) {
        pageGrades = ['Lớp 5'];
        pageSectionTitle = 'Yêu cầu cần đạt và Nội dung giáo dục môn Công nghệ Lớp 5';
      }
    }

    return {
      v3FileCode: def.v3FileCode,
      v3FileName: def.v3FileName,
      subject: def.subject,
      subjectLabel: def.subjectLabel,
      grades: pageGrades,
      sectionTitle: pageSectionTitle,
      inPrimaryScope: true,
    };
  }

  // Các trang THCS/THPT trong TL02 (29–62) và TL03 (17–47) được giữ riêng ở trạng thái ngoài phạm vi tiểu học
  return {
    v3FileCode: docCode === 'TL02' ? 'REF-TL02-THCS-THPT' : 'REF-TL03-THCS-THPT',
    v3FileName: `${docCode}_Phan_tham_chieu_THCS_THPT.txt`,
    subject: docCode === 'TL02' ? 'tin-hoc' : 'cong-nghe',
    subjectLabel: docCode === 'TL02' ? 'Tin học' : 'Công nghệ',
    grades: ['Ngoài phạm vi tiểu học'],
    sectionTitle:
      docCode === 'TL02'
        ? 'Nội dung giáo dục môn Tin học cấp THCS/THPT (ngoài phạm vi lớp 3–5)'
        : 'Nội dung giáo dục môn Công nghệ cấp THCS/THPT (ngoài phạm vi lớp 3–5)',
    inPrimaryScope: false,
  };
}

function normalizePageText(rawItems) {
  const joined = rawItems
    .map((item) => (typeof item.str === 'string' ? item.str : ''))
    .join(' ');
  return joined.replace(/\s+/g, ' ').trim();
}

async function buildCorpus() {
  const chunks = [];

  for (const src of SOURCE_PDFS) {
    if (!fs.existsSync(src.filePath)) {
      throw new Error(`Không tìm thấy tệp PDF nguồn: ${src.filePath}`);
    }
    const bytes = new Uint8Array(fs.readFileSync(src.filePath));
    const pdfDoc = await pdfjs.getDocument({ data: bytes, useSystemFonts: true }).promise;

    for (let pageNumber = 1; pageNumber <= pdfDoc.numPages; pageNumber++) {
      const page = await pdfDoc.getPage(pageNumber);
      const textContent = await page.getTextContent();
      const content = normalizePageText(textContent.items);
      const meta = classifyPage(src.docCode, pageNumber);

      chunks.push({
        id: `${src.docCode}-P${String(pageNumber).padStart(2, '0')}`,
        docCode: src.docCode,
        docTitle: src.docTitle,
        fileUrl: src.fileUrl,
        pageNumber,
        v3FileCode: meta.v3FileCode,
        v3FileName: meta.v3FileName,
        subject: meta.subject,
        subjectLabel: meta.subjectLabel,
        grades: meta.grades,
        sectionTitle: meta.sectionTitle,
        inPrimaryScope: meta.inPrimaryScope,
        content,
      });
    }
  }

  const indexTable = V3_INDEX_DEFINITIONS.map((def) => {
    const matchingChunks = chunks.filter((c) => c.v3FileCode === def.v3FileCode);
    return {
      v3FileCode: def.v3FileCode,
      v3FileName: def.v3FileName,
      docCode: def.docCode,
      subject: def.subject,
      subjectLabel: def.subjectLabel,
      grades: def.grades,
      pageRange: def.pageRanges.map(([s, e]) => `${s}–${e}`).join(', '),
      pageCount: matchingChunks.length,
      sectionTitle: def.sectionTitle,
    };
  });

  const payload = {
    generatedAt: new Date().toISOString(),
    methodology: 'V3 (12 phân vùng nguồn có cấu trúc + bảng chỉ mục nguồn)',
    totalPagesIndexed: chunks.length,
    primaryScopePagesCount: chunks.filter((c) => c.inPrimaryScope).length,
    indexTable,
    chunks,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2), 'utf8');
  console.log(
    `Built V3 RAG corpus: ${payload.totalPagesIndexed} pages (${payload.primaryScopePagesCount} primary-scope pages) across ${indexTable.length} V3 modules.`
  );
}

buildCorpus().catch((err) => {
  console.error(err);
  process.exit(1);
});
