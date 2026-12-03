import { DocumentCode } from './knowledgeRepository';

export type CurriculumSubjectId = 'tin-hoc' | 'cong-nghe';
export type PrimaryGrade = 3 | 4 | 5;
export type ProgressionRelationType = 'inherited' | 'expanded';

export interface SourceRef {
  docCode: DocumentCode;
  pageStart: number;
  pageEnd?: number;
  note?: string;
}

export interface CurriculumNodeItem {
  id: string;
  subjectId: CurriculumSubjectId;
  strandId: string;
  strandCode: string;
  strandTitle: string;
  grade: PrimaryGrade;
  title: string;
  isOptional?: boolean;
  optionalGroupNote?: string;
  source: SourceRef;
  /** Yêu cầu cần đạt nguyên văn theo văn bản chương trình */
  officialOutcomes: string[];
  /** Liên hệ năng lực đặc thù có căn cứ trong TL02 / TL03 */
  competencyRefs: {
    code: string;
    label: string;
    source: SourceRef;
  }[];
  /** Nhận định phân tích học thuật của hệ thống UED AI (tách biệt với nguyên văn) */
  systemAnalysis: {
    roleInGrade: string;
    unverifiedOrGapNote?: string;
  };
}

export interface ProgressionEdge {
  id: string;
  subjectId: CurriculumSubjectId;
  strandId: string;
  fromNodeId: string;
  toNodeId: string;
  relationType: ProgressionRelationType;
  /** Căn cứ trích từ văn bản gốc lý giải mối liên hệ kế thừa/mở rộng */
  evidenceBasis: string;
  evidenceSource: SourceRef;
}

export interface CurriculumStrand {
  id: string;
  subjectId: CurriculumSubjectId;
  code: string;
  title: string;
  source: SourceRef;
  /** Tỉ lệ thời lượng tham khảo (% số tiết) nếu được quy định trong tài liệu gốc */
  timeShareByGrade?: Record<PrimaryGrade, string>;
  overviewNote: string;
}

export interface SubjectMapMeta {
  id: CurriculumSubjectId;
  name: string;
  officialDocCode: DocumentCode;
  officialDocTitle: string;
  annualPeriodsNote: string;
  annualPeriodsSource: SourceRef;
  curriculumPrincipleQuote: string;
  curriculumPrincipleSource: SourceRef;
  timeShareVerified: boolean;
  timeShareNote: string;
}

export const CURRICULUM_SUBJECTS_META: Record<CurriculumSubjectId, SubjectMapMeta> = {
  'tin-hoc': {
    id: 'tin-hoc',
    name: 'Môn Tin học (Cấp tiểu học)',
    officialDocCode: 'TL02',
    officialDocTitle: 'Chương trình giáo dục phổ thông môn Tin học (Thông tư 32/2018/TT-BGDĐT)',
    annualPeriodsNote:
      'Phân môn Tin học: 35 tiết/lớp/năm học (trong tổng 70 tiết/năm học của môn Tin học và Công nghệ lớp 3, 4, 5).',
    annualPeriodsSource: { docCode: 'TL02', pageStart: 73, note: 'TL01 Tr. 9 quy định 70 tiết chung' },
    curriculumPrincipleQuote:
      'Phát triển mạch kiến thức vừa theo đường thẳng vừa đồng tâm, xây dựng hệ thống khái niệm cốt lõi; các chủ đề lớn xuyên suốt các cấp học với yêu cầu cần đạt nâng cao dần.',
    curriculumPrincipleSource: { docCode: 'TL02', pageStart: 5 },
    timeShareVerified: true,
    timeShareNote:
      'TL02 (Trang 73) có bảng phương án đề xuất tỉ lệ % thời lượng tham khảo theo từng chủ đề A–F (và 6% đánh giá định kì) cho mỗi lớp 3, 4, 5.',
  },
  'cong-nghe': {
    id: 'cong-nghe',
    name: 'Môn Công nghệ (Cấp tiểu học)',
    officialDocCode: 'TL03',
    officialDocTitle: 'Chương trình giáo dục phổ thông môn Công nghệ (Thông tư 32/2018/TT-BGDĐT)',
    annualPeriodsNote:
      'Phân môn Công nghệ: 35 tiết/lớp/năm học (trong tổng 70 tiết/năm học của môn Tin học và Công nghệ lớp 3, 4, 5).',
    annualPeriodsSource: { docCode: 'TL03', pageStart: 53, note: 'TL01 Tr. 9 quy định 70 tiết chung' },
    curriculumPrincipleQuote:
      'Ở cấp tiểu học, học sinh được khám phá thế giới kĩ thuật, công nghệ thông qua các chủ đề đơn giản về công nghệ và đời sống, sản phẩm công nghệ trong gia đình, an toàn với công nghệ và trải nghiệm thủ công kĩ thuật, lắp ráp mô hình đơn giản.',
    curriculumPrincipleSource: { docCode: 'TL01', pageStart: 22 },
    timeShareVerified: false,
    timeShareNote:
      'Văn bản gốc TL03 không quy định bảng phân bổ tỉ lệ % số tiết cho từng nội dung cụ thể ở lớp 3, 4, 5; giáo viên và tác giả SGK chủ động sắp xếp trong khung 35 tiết/lớp/năm học.',
  },
};

export const CURRICULUM_STRANDS: CurriculumStrand[] = [
  // ======================== TIN HỌC (TL02) ========================
  {
    id: 'th-a',
    subjectId: 'tin-hoc',
    code: 'Chủ đề A',
    title: 'Máy tính và em',
    source: { docCode: 'TL02', pageStart: 17 },
    timeShareByGrade: { 3: '40%', 4: '11%', 5: '9%' },
    overviewNote:
      'Chủ đề nền tảng về thông tin, thiết bị số, kĩ năng bàn phím và vai trò của máy tính trong học tập, giải trí.',
  },
  {
    id: 'th-b',
    subjectId: 'tin-hoc',
    code: 'Chủ đề B',
    title: 'Mạng máy tính và Internet',
    source: { docCode: 'TL02', pageStart: 17 },
    timeShareByGrade: { 3: '6%', 4: '6%', 5: '6%' },
    overviewNote:
      'Tuyến nội dung liên thông từ nhận biết trang web (Lớp 3) đến phân biệt dạng thông tin & an toàn truy cập (Lớp 4) và tìm kiếm, chia sẻ thông tin phục vụ nhiệm vụ (Lớp 5).',
  },
  {
    id: 'th-c',
    subjectId: 'tin-hoc',
    code: 'Chủ đề C',
    title: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    source: { docCode: 'TL02', pageStart: 17 },
    timeShareByGrade: { 3: '14%', 4: '14%', 5: '11%' },
    overviewNote:
      'Gồm hai nhánh song song xuyên suốt 3 lớp: nhánh Tìm kiếm thông tin (từ sắp xếp đến tìm trên Internet và giải quyết vấn đề) và nhánh Quản lí cây thư mục & tệp.',
  },
  {
    id: 'th-d',
    subjectId: 'tin-hoc',
    code: 'Chủ đề D',
    title: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
    source: { docCode: 'TL02', pageStart: 17 },
    timeShareByGrade: { 3: '3%', 4: '3%', 5: '3%' },
    overviewNote:
      'Mở rộng từ bảo vệ thông tin cá nhân/gia đình (Lớp 3) sang bản quyền sử dụng phần mềm (Lớp 4) và bản quyền, tính riêng tư của nội dung thông tin (Lớp 5).',
  },
  {
    id: 'th-e',
    subjectId: 'tin-hoc',
    code: 'Chủ đề E',
    title: 'Ứng dụng tin học',
    source: { docCode: 'TL02', pageStart: 17, pageEnd: 18 },
    timeShareByGrade: { 3: '14%', 4: '37%', 5: '20%' },
    overviewNote:
      'Kết hợp nội dung bắt buộc (trình chiếu ở Lớp 3–4, soạn thảo văn bản ở Lớp 4–5) và 02 chủ đề con lựa chọn ở mỗi lớp.',
  },
  {
    id: 'th-f',
    subjectId: 'tin-hoc',
    code: 'Chủ đề F',
    title: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    source: { docCode: 'TL02', pageStart: 18 },
    timeShareByGrade: { 3: '17%', 4: '23%', 5: '45%' },
    overviewNote:
      'Tỉ trọng tăng mạnh từ 17% (Lớp 3) lên 45% (Lớp 5), chuyển từ tư duy từng bước và điều kiện "Nếu... Thì..." sang lập trình trực quan với cấu trúc điều khiển, biến nhớ và kịch bản nhóm.',
  },

  // ======================== CÔNG NGHỆ (TL03) ========================
  {
    id: 'cn-1',
    subjectId: 'cong-nghe',
    code: 'Mạch 1',
    title: 'Công nghệ và đời sống',
    source: { docCode: 'TL03', pageStart: 10, pageEnd: 15 },
    overviewNote:
      'Khám phá bản chất, vai trò, cách sử dụng an toàn các sản phẩm công nghệ gia đình (Lớp 3, Lớp 5) và chuyên đề chăm sóc hoa, cây cảnh trong chậu (Lớp 4).',
  },
  {
    id: 'cn-2',
    subjectId: 'cong-nghe',
    code: 'Mạch 2',
    title: 'Thủ công kĩ thuật',
    source: { docCode: 'TL03', pageStart: 10, pageEnd: 16 },
    overviewNote:
      'Phát triển từ làm đồ dùng, biển báo, đồ chơi bằng vật liệu/dụng cụ đơn giản (Lớp 3) sang lắp ghép mô hình kĩ thuật & đồ chơi dân gian (Lớp 4), tiến tới lắp ráp mô hình xe điện, điện gió, điện mặt trời (Lớp 5).',
  },
];

export const CURRICULUM_NODES: CurriculumNodeItem[] = [
  // ======================== TIN HỌC — LỚP 3 ========================
  {
    id: 'th-3-a1',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    strandCode: 'Chủ đề A',
    strandTitle: 'Máy tính và em',
    grade: 3,
    title: 'Thông tin và xử lí thông tin',
    source: { docCode: 'TL02', pageStart: 18 },
    officialOutcomes: [
      'Nêu được ví dụ đơn giản minh hoạ cho vai trò quan trọng của thông tin thu nhận hàng ngày đối với việc ra quyết định của con người. Nhận biết được trong ví dụ của giáo viên, cái gì là thông tin và đâu là quyết định.',
      'Nhận biết được ba dạng thông tin hay gặp: chữ, âm thanh, hình ảnh. Nhận ra được trong ví dụ của giáo viên: Thông tin thu nhận và được xử lí là gì, kết quả của xử lí là hành động hay ý nghĩ gì. Nêu được ví dụ minh hoạ cho nhận xét: Bộ óc của con người là một bộ phận xử lí thông tin.',
      'Nêu được ví dụ minh hoạ cho nhận xét: Cuộc sống quanh ta có những máy móc tiếp nhận thông tin để quyết định hành động. Nhận ra được trong ví dụ của giáo viên, máy đã xử lí thông tin nào và kết quả xử lí ra sao.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Sử dụng và quản lí các phương tiện ICT', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Khởi tạo khái niệm gốc về thông tin, 3 dạng thông tin (chữ, âm thanh, hình ảnh) và quy trình thu nhận – xử lí – ra quyết định của con người và máy móc.',
    },
  },
  {
    id: 'th-3-a2',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    strandCode: 'Chủ đề A',
    strandTitle: 'Máy tính và em',
    grade: 3,
    title: 'Khám phá máy tính',
    source: { docCode: 'TL02', pageStart: 19 },
    officialOutcomes: [
      'Nhận diện và phân biệt được hình dạng thường gặp của những máy tính thông dụng như máy tính để bàn, máy tính xách tay, máy tính bảng, điện thoại thông minh cùng các thành phần cơ bản của chúng (màn hình, thân máy, bàn phím, chuột).',
      'Nêu được sơ lược về chức năng của bàn phím và chuột, màn hình và loa. Nhận biết được màn hình cảm ứng của máy tính bảng, điện thoại thông minh,... cũng là thiết bị tiếp nhận thông tin vào.',
      'Cầm được chuột đúng cách, thực hiện được các thao tác cơ bản: di chuyển, nháy, nháy đúp, kéo thả chuột.',
      'Khởi động được máy tính. Kích hoạt được một phần mềm ứng dụng. Ra khỏi được hệ thống đang chạy theo đúng cách. Nêu được ví dụ cụ thể về những thao tác không đúng sẽ gây tổn hại cho thiết bị khi sử dụng.',
      'Biết và ngồi đúng tư thế khi làm việc với máy tính, biết vị trí phù hợp của màn hình (với mắt, với nguồn sáng trong phòng,...). Nêu được tác hại của việc ngồi sai tư thế hoặc sử dụng máy tính quá thời gian quy định cho lứa tuổi. Nhận ra được tư thế ngồi sai khi làm việc với máy tính.',
      'Biết thực hiện quy tắc an toàn về điện, có ý thức đề phòng tai nạn về điện khi sử dụng máy tính.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Nhận diện, phân biệt thiết bị số & thao tác cơ bản', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLb', label: 'Bảo vệ sức khoẻ khi sử dụng thiết bị kĩ thuật số', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Cung cấp kiến thức thiết bị bên ngoài, thao tác chuột, bật/tắt máy đúng cách và an toàn sức khoẻ – an toàn điện trước khi học phần cứng/phần mềm ở Lớp 4.',
    },
  },
  {
    id: 'th-3-a3',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    strandCode: 'Chủ đề A',
    strandTitle: 'Máy tính và em',
    grade: 3,
    title: 'Làm quen với cách gõ bàn phím',
    source: { docCode: 'TL02', pageStart: 19 },
    officialOutcomes: [
      'Chỉ ra được khu vực chính của bàn phím và nêu được tên các hàng phím.',
      'Biết vị trí đặt các ngón tay trên hàng phím cơ sở và thực hiện được thao tác gõ các phím ở hàng cơ sở, hàng trên, hàng dưới đúng quy định của cách gõ bàn phím.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Thao tác cơ bản với thiết bị nhập', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Bước khởi đầu kĩ năng gõ phím đúng vị trí ngón tay ở 3 hàng phím chữ (cơ sở, trên, dưới), làm tiền đề trực tiếp cho gõ hàng phím số và văn bản ở Lớp 4.',
    },
  },
  {
    id: 'th-3-b1',
    subjectId: 'tin-hoc',
    strandId: 'th-b',
    strandCode: 'Chủ đề B',
    strandTitle: 'Mạng máy tính và Internet',
    grade: 3,
    title: 'Xem tin và giải trí trên trang web',
    source: { docCode: 'TL02', pageStart: 19, pageEnd: 20 },
    officialOutcomes: [
      'Nêu được ví dụ về tin tức và chương trình giải trí có thể xem được khi truy cập Internet (như xem tin dự báo thời tiết, nghe ca nhạc,...).',
      'Nêu được ví dụ thông tin nào đó không có sẵn trong máy tính đang sử dụng nhưng có thể tìm thấy trên Internet.',
      'Biết được không phải thông tin nào trên Internet cũng phù hợp với lứa tuổi.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Nhận biết nguồn dữ liệu số', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLb', label: 'Ý thức chọn lọc thông tin phù hợp lứa tuổi', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Giúp học sinh phân biệt thông tin có sẵn trên máy với thông tin trên Internet và bước đầu nhận thức tính phù hợp lứa tuổi.',
    },
  },
  {
    id: 'th-3-c1',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    strandCode: 'Chủ đề C',
    strandTitle: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    grade: 3,
    title: 'Sắp xếp để dễ tìm',
    source: { docCode: 'TL02', pageStart: 20 },
    officialOutcomes: [
      'Giải thích được nếu sắp xếp những gì ta có một cách hợp lí thì khi cần sẽ tìm được nhanh hơn.',
      'Sắp xếp được đồ vật hay dữ liệu hợp lí theo một số yêu cầu cụ thể. Ví dụ: xếp một số mảnh bìa có ghi chữ cái theo thứ tự abc; xếp sách vở vào một ngăn tủ, xếp ảnh vào một ngăn tủ khác, quần áo vào ngăn khác nữa, trong ngăn tủ lớn xếp sách có thể chia làm các ngăn nhỏ hơn (ngăn chứa sách, ngăn chứa vở, ngăn chứa truyện,...).',
      'Nêu được cách tìm đúng và nhanh đối tượng cần tìm dựa trên sự sắp xếp.',
      'Biết được có thể biểu diễn một sắp xếp, phân loại cụ thể bằng sơ đồ hình cây.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Tổ chức và tìm kiếm thông tin logic', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Hình thành tư duy phân loại bằng sơ đồ hình cây ngay trong đời sống để nối trực tiếp sang cấu trúc cây thư mục trên máy tính.',
    },
  },
  {
    id: 'th-3-c2',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    strandCode: 'Chủ đề C',
    strandTitle: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    grade: 3,
    title: 'Làm quen với thư mục lưu trữ thông tin trong máy tính',
    source: { docCode: 'TL02', pageStart: 20 },
    officialOutcomes: [
      'Nhận biết được tệp, thư mục và ổ đĩa.',
      'Mô tả sơ lược được vai trò của cấu trúc cây thư mục trong việc lưu các tệp và các thư mục.',
      'Tìm hiểu được cấu trúc cây của một thư mục để biết nó chứa những thư mục con nào, những tệp nào.',
      'Thực hiện được việc tạo, xoá, đổi tên thư mục.',
      'Tìm được tệp ở thư mục cho trước theo yêu cầu.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Quản lí tệp và thư mục cơ bản', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLc', label: 'Tìm thông tin trong máy tính theo hướng dẫn', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Chuyển hoá sơ đồ hình cây sang thao tác nhận biết tệp/thư mục/ổ đĩa và tạo – xoá – đổi tên thư mục ở mức làm quen.',
    },
  },
  {
    id: 'th-3-d1',
    subjectId: 'tin-hoc',
    strandId: 'th-d',
    strandCode: 'Chủ đề D',
    strandTitle: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
    grade: 3,
    title: 'Sử dụng thông tin cá nhân trong môi trường số một cách phù hợp',
    source: { docCode: 'TL02', pageStart: 20 },
    officialOutcomes: [
      'Biết được thông tin cá nhân và gia đình có thể được lưu trữ và trao đổi nhờ máy tính.',
      'Có ý thức bảo vệ thông tin cá nhân và gia đình khi giao tiếp qua máy tính; biết được việc người xấu có thể lợi dụng những thông tin này gây hại cho em và gia đình.',
    ],
    competencyRefs: [
      { code: 'NLb', label: 'Bảo vệ thông tin số hoá của cá nhân', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Đặt nền móng nhận thức an toàn thông tin cá nhân và gia đình trong môi trường số trước khi học về bản quyền phần mềm (Lớp 4) và bản quyền nội dung thông tin (Lớp 5).',
    },
  },
  {
    id: 'th-3-e1',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 3,
    title: 'Làm quen với bài trình chiếu đơn giản',
    source: { docCode: 'TL02', pageStart: 20, pageEnd: 21 },
    officialOutcomes: [
      'Nhận biết được biểu tượng của phần mềm trình chiếu và kích hoạt được bằng cách nháy chuột vào biểu tượng.',
      'Tạo được tệp trình chiếu, gõ được một vài dòng văn bản đơn giản không dấu, đưa được ảnh vào một trang chiếu, lưu và đặt được tên cho tệp trình chiếu.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Tạo sản phẩm số đơn giản phục vụ học tập', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Yêu cầu ở mức tối giản (văn bản không dấu, chèn ảnh, lưu tệp), chuẩn bị trực tiếp cho bài trình chiếu nhiều trang có định dạng và hiệu ứng ở Lớp 4.',
    },
  },
  {
    id: 'th-3-e2',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 3,
    title: 'Sử dụng công cụ đa phương tiện để tìm hiểu thế giới tự nhiên',
    isOptional: true,
    optionalGroupNote: 'Chọn ít nhất 1 trong 2 chủ đề con ở Chủ đề E Lớp 3 (TL02 Tr. 17–18, 21)',
    source: { docCode: 'TL02', pageStart: 21 },
    officialOutcomes: [
      'Nhận thấy nhờ sử dụng máy tính mà con người quan sát được và biết thêm về thế giới tự nhiên một cách sinh động và trực quan. Ví dụ: Máy tính giúp quan sát về loài vật, về Trái Đất quay quanh Mặt Trời.',
      'Kể lại được những gì quan sát đã đem lại thêm hiểu biết mới.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Sử dụng phần mềm học tập hỗ trợ khám phá', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nhánh lựa chọn giúp học sinh trải nghiệm công cụ đa phương tiện để quan sát thế giới tự nhiên.',
    },
  },
  {
    id: 'th-3-e3',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 3,
    title: 'Sử dụng phần mềm luyện tập thao tác với chuột máy tính',
    isOptional: true,
    optionalGroupNote: 'Chọn ít nhất 1 trong 2 chủ đề con ở Chủ đề E Lớp 3 (TL02 Tr. 17–18, 21)',
    source: { docCode: 'TL02', pageStart: 21 },
    officialOutcomes: [
      'Cầm chuột đúng cách.',
      'Thực hiện được các thao tác với chuột: di chuyển con trỏ chuột, kéo thả chuột, nháy nút chuột, nháy đúp, sử dụng nút cuộn của chuột.',
      'Nhận thấy phần mềm đã hướng dẫn thao tác đúng với chuột máy tính.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Thành thạo thao tác với thiết bị điều khiển chuột', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLd', label: 'Sử dụng phần mềm luyện tập', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nhánh lựa chọn củng cố kĩ năng thao tác chuột thông qua phần mềm hướng dẫn tương tác.',
    },
  },
  {
    id: 'th-3-f1',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    strandCode: 'Chủ đề F',
    strandTitle: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    grade: 3,
    title: 'Thực hiện công việc theo các bước',
    source: { docCode: 'TL02', pageStart: 21, pageEnd: 22 },
    officialOutcomes: [
      'Nêu được một số công việc hàng ngày được thực hiện theo từng bước, mỗi bước là một việc nhỏ hơn, các bước phải được sắp xếp thứ tự.',
      'Nhận biết được việc chia một nhiệm vụ lớn thành những nhiệm vụ nhỏ hơn là để dễ hiểu và dễ thực hiện hơn.',
      'Nêu được ví dụ về một việc thường làm có thể chia thành những việc nhỏ hơn, chẳng hạn làm một phép tính hay chuẩn bị cặp sách trước khi đi học có thể gồm một số bước.',
      'Sử dụng được cách nói “ Nếu...Thì... ” thể hiện quyết định thực hiện một việc hay không tuỳ thuộc vào một điều kiện có được thoả mãn hay không.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Diễn đạt các bước giải quyết vấn đề theo kiểu thuật toán', source: { docCode: 'TL02', pageStart: 9, pageEnd: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Khởi tạo tư duy thuật toán không cần viết mã: phân rã công việc theo thứ tự bước và cấu trúc điều kiện ngôn ngữ tự nhiên "Nếu... Thì...".',
    },
  },
  {
    id: 'th-3-f2',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    strandCode: 'Chủ đề F',
    strandTitle: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    grade: 3,
    title: 'Nhiệm vụ của em và sự trợ giúp của máy tính',
    source: { docCode: 'TL02', pageStart: 22 },
    officialOutcomes: [
      'Phát biểu được nhiệm vụ đặt ra bằng cách xác định những gì đã cho trước, cần làm gì hay cần tạo ra sản phẩm số nào.',
      'Chia được một công việc cụ thể thành những việc nhỏ hơn, trong đó có những việc có thể thực hiện với trợ giúp của máy tính.',
      'Thực hiện được nhiệm vụ do giáo viên đặt ra, có sử dụng máy tính.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Xác định bài toán & chia nhỏ nhiệm vụ với máy tính', source: { docCode: 'TL02', pageStart: 9, pageEnd: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Gắn kết phân rã công việc với xác định "đã cho" – "cần làm" và bước đầu chuyển một phần việc sang máy tính thực hiện.',
    },
  },

  // ======================== TIN HỌC — LỚP 4 ========================
  {
    id: 'th-4-a1',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    strandCode: 'Chủ đề A',
    strandTitle: 'Máy tính và em',
    grade: 4,
    title: 'Phần cứng và phần mềm',
    source: { docCode: 'TL02', pageStart: 22 },
    officialOutcomes: [
      'Nêu được tên một số thiết bị phần cứng và phần mềm đã biết.',
      'Nêu được sơ lược về vai trò của phần cứng, phần mềm và mối quan hệ phụ thuộc lẫn nhau giữa chúng.',
      'Nêu được ví dụ cụ thể về một số thao tác không đúng sẽ gây ra lỗi cho phần cứng và phần mềm trong quá trình sử dụng máy tính.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Hiểu biết về thiết bị phần cứng & phần mềm', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Khái quát hoá từ các thành phần máy tính đã biết ở Lớp 3 lên hai khái niệm cốt lõi "phần cứng" – "phần mềm" và sự phụ thuộc lẫn nhau.',
    },
  },
  {
    id: 'th-4-a2',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    strandCode: 'Chủ đề A',
    strandTitle: 'Máy tính và em',
    grade: 4,
    title: 'Lợi ích của việc gõ bàn phím đúng cách',
    source: { docCode: 'TL02', pageStart: 22 },
    officialOutcomes: [
      'Giải thích được lợi ích của việc gõ bàn phím đúng cách.',
      'Biết vị trí đặt các ngón tay trên hàng phím số và thực hiện được thao tác gõ đúng cách.',
      'Gõ được đúng cách một đoạn văn bản ngắn khoảng 50 từ.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Thành thạo kĩ năng gõ bàn phím đúng cách', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở rộng trực tiếp từ 3 hàng phím chữ ở Lớp 3 sang hàng phím số và nâng chuẩn thực hành gõ đoạn văn bản khoảng 50 từ.',
    },
  },
  {
    id: 'th-4-b1',
    subjectId: 'tin-hoc',
    strandId: 'th-b',
    strandCode: 'Chủ đề B',
    strandTitle: 'Mạng máy tính và Internet',
    grade: 4,
    title: 'Thông tin trên trang web',
    source: { docCode: 'TL02', pageStart: 22, pageEnd: 23 },
    officialOutcomes: [
      'Nhận biết và phân biệt được các loại thông tin chính trên trang web: văn bản, hình ảnh, âm thanh, siêu văn bản.',
      'Giải thích được sơ lược tác hại khi trẻ em cố tình truy cập vào những trang web không phù hợp lứa tuổi và không nên xem.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Nhận biết dạng thông tin trên trang web', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLb', label: 'Ý thức phòng tránh nội dung độc hại trên web', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Bổ sung thêm khái niệm "siêu văn bản" bên cạnh văn bản/hình ảnh/âm thanh và nâng nhận thức an toàn web từ mức "biết" (Lớp 3) lên "giải thích sơ lược tác hại".',
    },
  },
  {
    id: 'th-4-c1',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    strandCode: 'Chủ đề C',
    strandTitle: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    grade: 4,
    title: 'Bước đầu tìm kiếm thông tin trên Internet',
    source: { docCode: 'TL02', pageStart: 23 },
    officialOutcomes: [
      'Xác định được chủ đề (từ khoá) của thông tin cần tìm.',
      'Biết cách dùng máy tìm kiếm để tìm thông tin theo chủ đề (từ khoá).',
      'Thực hiện được việc tìm kiếm thông tin trên Internet có sự trợ giúp của giáo viên hoặc phụ huynh.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Tìm thông tin trên Internet theo hướng dẫn', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Chuyển từ tư duy tìm kiếm dựa trên sắp xếp/cây (Lớp 3) sang kĩ năng xác định từ khoá và sử dụng máy tìm kiếm có hướng dẫn.',
    },
  },
  {
    id: 'th-4-c2',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    strandCode: 'Chủ đề C',
    strandTitle: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    grade: 4,
    title: 'Tổ chức cây thư mục lưu trữ thông tin trong máy tính',
    source: { docCode: 'TL02', pageStart: 23 },
    officialOutcomes: [
      'Thực hiện được các thao tác cơ bản với thư mục và tệp: tạo và xoá thư mục, xoá tệp, di chuyển một thư mục hay một tệp vào trong thư mục khác, sao chép thư mục và tệp, đổi tên tệp.',
      'Nêu được tác hại khi thao tác nhầm, từ đó có ý thức cẩn thận khi thực hiện những thao tác nêu trên.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Thao tác tổ chức, sao chép, di chuyển tệp & thư mục', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở rộng bộ thao tác từ thư mục đơn thuần (Lớp 3) sang quản lí cả tệp và thư mục (xoá tệp, di chuyển, sao chép, đổi tên tệp) và an toàn dữ liệu khi thao tác.',
    },
  },
  {
    id: 'th-4-d1',
    subjectId: 'tin-hoc',
    strandId: 'th-d',
    strandCode: 'Chủ đề D',
    strandTitle: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
    grade: 4,
    title: 'Bản quyền sử dụng phần mềm',
    source: { docCode: 'TL02', pageStart: 23 },
    officialOutcomes: [
      'Nêu được một vài ví dụ cụ thể về phần mềm miễn phí và phần mềm không miễn phí.',
      'Biết rằng chỉ được sử dụng phần mềm có bản quyền khi được phép.',
    ],
    competencyRefs: [
      { code: 'NLb', label: 'Nhận thức bản quyền ở mức đơn giản', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở rộng phạm vi đạo đức – pháp luật số từ thông tin cá nhân (Lớp 3) sang tôn trọng quyền sở hữu đối với phần mềm.',
    },
  },
  {
    id: 'th-4-e1',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 4,
    title: 'Tạo bài trình chiếu',
    source: { docCode: 'TL02', pageStart: 23 },
    officialOutcomes: [
      'Thực hiện được thành thạo việc kích hoạt và ra khỏi phần mềm trình chiếu.',
      'Tạo được tệp trình chiếu đơn giản (khoảng 4 trang) có chữ hoa và chữ thường, có ảnh, có sử dụng công cụ gạch đầu dòng. Biết lưu tệp sản phẩm vào đúng thư mục theo yêu cầu.',
      'Định dạng được kiểu, màu, kích thước chữ cho văn bản trên trang chiếu.',
      'Sử dụng được một vài hiệu ứng chuyển trang đơn giản.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Tạo sản phẩm trình chiếu phục vụ học tập', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nâng cấp rõ rệt từ 1 trang không dấu (Lớp 3) lên bài trình chiếu ~4 trang tiếng Việt đầy đủ định dạng chữ, gạch đầu dòng và hiệu ứng chuyển trang.',
    },
  },
  {
    id: 'th-4-e2',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 4,
    title: 'Tập soạn thảo văn bản',
    source: { docCode: 'TL02', pageStart: 23, pageEnd: 24 },
    officialOutcomes: [
      'Nhận biết được biểu tượng của phần mềm soạn thảo văn bản và kích hoạt được bằng chuột.',
      'Soạn thảo được văn bản tiếng Việt có chữ hoa, có dấu và lưu trữ được vào thư mục theo yêu cầu. Mở được tệp có sẵn, đặt và đổi được tên tệp.',
      'Đưa được hình ảnh vào văn bản.',
      'Chỉnh sửa được văn bản với các thao tác chọn, xoá, sao chép, di chuyển một đoạn văn bản.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Tạo văn bản số cơ bản', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở mới kĩ năng soạn thảo văn bản tiếng Việt có dấu, chèn ảnh và biên tập cơ bản — nối tiếp trực tiếp sang Thực hành soạn thảo văn bản Lớp 5.',
    },
  },
  {
    id: 'th-4-e3',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 4,
    title: 'Sử dụng công cụ đa phương tiện để tìm hiểu lịch sử, văn hoá',
    isOptional: true,
    optionalGroupNote: 'Chọn ít nhất 1 trong 2 chủ đề con ở Chủ đề E Lớp 4 (TL02 Tr. 17–18, 24)',
    source: { docCode: 'TL02', pageStart: 24 },
    officialOutcomes: [
      'Nêu được ví dụ minh hoạ việc sử dụng phần mềm máy tính hoặc video giúp biết thêm những thông tin sinh động về lịch sử, văn hoá.',
      'Kể lại được điều quan sát và biết thêm qua sử dụng công cụ đa phương tiện.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Khai thác công cụ đa phương tiện trong học tập', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở rộng trục chủ đề con đa phương tiện từ thế giới tự nhiên (Lớp 3) sang lĩnh vực lịch sử, văn hoá (Lớp 4).',
    },
  },
  {
    id: 'th-4-e4',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 4,
    title: 'Sử dụng phần mềm luyện tập gõ bàn phím',
    isOptional: true,
    optionalGroupNote: 'Chọn ít nhất 1 trong 2 chủ đề con ở Chủ đề E Lớp 4 (TL02 Tr. 17–18, 24)',
    source: { docCode: 'TL02', pageStart: 24 },
    officialOutcomes: [
      'Nhận thấy được phần mềm có thể giúp tập gõ đúng cách, có thể “hướng dẫn” luyện gõ bằng hệ thống bảng chọn và các thông báo.',
      'Quen được với giao diện của phần mềm luyện gõ và tập gõ được theo yêu cầu thấp nhất, ví dụ như tập gõ phím Shift tạo chữ hoa, các dấu và các số.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Sử dụng phần mềm hỗ trợ rèn kĩ năng gõ phím', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLd', label: 'Tự luyện tập với phần mềm học tập', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Tiếp nối nhánh phần mềm luyện thao tác thiết bị (từ chuột ở Lớp 3 sang bàn phím có phím Shift, dấu, số ở Lớp 4).',
    },
  },
  {
    id: 'th-4-f1',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    strandCode: 'Chủ đề F',
    strandTitle: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    grade: 4,
    title: 'Làm quen với môi trường lập trình trực quan',
    source: { docCode: 'TL02', pageStart: 24 },
    officialOutcomes: [
      'Nhận ra được chương trình máy tính qua các trò chơi.',
      'Nêu được ví dụ cụ thể về sử dụng chương trình máy tính để diễn tả ý tưởng, câu chuyện theo từng bước.',
      'Tự thiết lập và tạo được chương trình đơn giản, ví dụ điều khiển một nhân vật chuyển động trên màn hình.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Biểu diễn thuật toán bằng lập trình trực quan', source: { docCode: 'TL02', pageStart: 9, pageEnd: 10 } },
      { code: 'NLd', label: 'Tạo sản phẩm số tương tác đơn giản', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Bước chuyển quan trọng từ mô tả các bước bằng lời/giấy (Lớp 3) sang tạo chương trình điều khiển nhân vật trong môi trường lập trình trực quan.',
    },
  },

  // ======================== TIN HỌC — LỚP 5 ========================
  {
    id: 'th-5-a1',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    strandCode: 'Chủ đề A',
    strandTitle: 'Máy tính và em',
    grade: 5,
    title: 'Những việc em có thể làm được nhờ máy tính',
    source: { docCode: 'TL02', pageStart: 25 },
    officialOutcomes: [
      'Nêu được ví dụ máy tính giúp giải trí, học tập, tìm kiếm, trao đổi thông tin, hợp tác với bạn bè và tạo ra sản phẩm số theo ý tưởng của bản thân.',
      'Thể hiện được mong muốn biết sử dụng máy tính thành thạo để làm được nhiều việc hơn.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Tạo sản phẩm số theo ý tưởng cá nhân', source: { docCode: 'TL02', pageStart: 10 } },
      { code: 'NLe', label: 'Trao đổi thông tin, hợp tác qua máy tính', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Tổng kết vai trò của máy tính cuối cấp tiểu học sau khi đã học thiết bị, phần cứng/phần mềm và thao tác cơ bản ở Lớp 3–4.',
    },
  },
  {
    id: 'th-5-b1',
    subjectId: 'tin-hoc',
    strandId: 'th-b',
    strandCode: 'Chủ đề B',
    strandTitle: 'Mạng máy tính và Internet',
    grade: 5,
    title: 'Tìm kiếm thông tin trên website',
    source: { docCode: 'TL02', pageStart: 25 },
    officialOutcomes: [
      'Tìm được trên website cho trước những thông tin phù hợp và có ích cho nhiệm vụ đặt ra.',
      'Hợp tác, chia sẻ được thông tin với các bạn trong nhóm để hoàn thành công việc được giao.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Chọn lọc thông tin có ích từ nguồn số', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLe', label: 'Hợp tác, chia sẻ thông tin trong nhóm', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nâng cấp từ nhận diện 4 dạng thông tin trên trang web (Lớp 4) sang khai thác website phục vụ nhiệm vụ học tập và hợp tác nhóm.',
    },
  },
  {
    id: 'th-5-c1',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    strandCode: 'Chủ đề C',
    strandTitle: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    grade: 5,
    title: 'Tìm kiếm thông tin trong giải quyết vấn đề',
    source: { docCode: 'TL02', pageStart: 25 },
    officialOutcomes: [
      'Giải thích được sự cần thiết, tầm quan trọng của việc thu thập và tìm kiếm thông tin trong giải quyết vấn đề.',
      'Tìm kiếm và chọn được thông tin phù hợp với vấn đề cần giải quyết.',
      'Thể hiện được sự hợp tác với người khác để giải quyết vấn đề cụ thể.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Tìm kiếm & chọn lọc thông tin để giải quyết vấn đề', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLe', label: 'Hợp tác trong giải quyết vấn đề', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nâng cấp từ tìm kiếm theo từ khoá có trợ giúp (Lớp 4) lên chủ động giải thích tầm quan trọng, chọn lọc thông tin và hợp tác giải quyết vấn đề.',
    },
  },
  {
    id: 'th-5-c2',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    strandCode: 'Chủ đề C',
    strandTitle: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    grade: 5,
    title: 'Cây thư mục và tìm tệp trên máy tính',
    source: { docCode: 'TL02', pageStart: 25 },
    officialOutcomes: [
      'Tạo được các thư mục với cấu trúc cây hợp lí.',
      'Sử dụng được công cụ tìm kiếm trên máy tính để tìm các thư mục và các tệp.',
    ],
    competencyRefs: [
      { code: 'NLa', label: 'Thiết kế cấu trúc cây thư mục hợp lí', source: { docCode: 'TL02', pageStart: 9 } },
      { code: 'NLc', label: 'Sử dụng công cụ tìm kiếm tệp/thư mục trên máy', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Hoàn thiện kĩ năng quản lí lưu trữ cục bộ: tự tổ chức cây thư mục hợp lí và sử dụng công cụ tìm kiếm của hệ điều hành.',
    },
  },
  {
    id: 'th-5-d1',
    subjectId: 'tin-hoc',
    strandId: 'th-d',
    strandCode: 'Chủ đề D',
    strandTitle: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
    grade: 5,
    title: 'Bản quyền nội dung thông tin',
    source: { docCode: 'TL02', pageStart: 25, pageEnd: 26 },
    officialOutcomes: [
      'Giải thích được một số khái niệm liên quan đến bản quyền nội dung thông tin.',
      'Nhận biết và giải thích sơ lược được một số vấn đề đạo đức và tính hợp lệ của việc truy cập nội dung, việc bảo mật thông tin.',
      'Thể hiện được sự tôn trọng tính riêng tư và bản quyền nội dung thông tin.',
      'Thể hiện được sự không đồng tình với hiện tượng sai trái, gian dối trong học tập và đời sống như xem thư riêng hay sao chép tệp của bạn khi chưa được sự đồng ý,…',
    ],
    competencyRefs: [
      { code: 'NLb', label: 'Tôn trọng bản quyền, quyền riêng tư & bảo mật thông tin', source: { docCode: 'TL02', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Hợp nhất và nâng cao cả hai tuyến trước đó: bản quyền (từ phần mềm Lớp 4 sang nội dung thông tin) và quyền riêng tư/bảo mật (từ Lớp 3).',
    },
  },
  {
    id: 'th-5-e1',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 5,
    title: 'Thực hành soạn thảo văn bản',
    source: { docCode: 'TL02', pageStart: 26 },
    officialOutcomes: [
      'Thực hiện thành thạo các thao tác chọn, xoá, sao chép, di chuyển một đoạn văn bản.',
      'Định dạng được kí tự để trình bày văn bản đẹp hơn: chọn kiểu, kích thước, màu sắc cho chữ.',
      'Đưa được hình ảnh vào trong văn bản một cách thành thạo.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Hoàn thiện kĩ năng tạo văn bản số', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nâng chuẩn từ "tập soạn thảo" (Lớp 4) lên mức "thành thạo" biên tập đoạn văn bản, chèn ảnh và bổ sung định dạng kí tự (kiểu, kích thước, màu sắc chữ).',
    },
  },
  {
    id: 'th-5-e2',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 5,
    title: 'Sử dụng phần mềm đồ hoạ tạo sản phẩm số đơn giản',
    isOptional: true,
    optionalGroupNote: 'Chọn ít nhất 1 trong 2 chủ đề con ở Chủ đề E Lớp 5 (TL02 Tr. 17–18, 26)',
    source: { docCode: 'TL02', pageStart: 26 },
    officialOutcomes: [
      'Tạo được sản phẩm số đơn giản nhờ sử dụng phần mềm đồ hoạ, ví dụ thiệp chúc mừng để tặng người thân nhân một dịp đặc biệt.',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Tạo sản phẩm số sáng tạo (thiệp, bức vẽ)', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Chủ đề con tự chọn hướng sáng tạo sản phẩm đồ hoạ số (ứng với ví dụ bưu thiệp/bức vẽ trong mục tiêu tiểu học TL02 Tr. 7, 10).',
      unverifiedOrGapNote:
        'Không nối thẳng từ chủ đề con Lớp 4 vì Lớp 5 chuyển từ quan sát/luyện tập sang phần mềm đồ hoạ; chỉ nối nhánh ứng dụng đa phương tiện ở chủ đề con còn lại.',
    },
  },
  {
    id: 'th-5-e3',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    strandCode: 'Chủ đề E',
    strandTitle: 'Ứng dụng tin học',
    grade: 5,
    title: 'Sử dụng công cụ đa phương tiện hỗ trợ tạo sản phẩm đơn giản',
    isOptional: true,
    optionalGroupNote: 'Chọn ít nhất 1 trong 2 chủ đề con ở Chủ đề E Lớp 5 (TL02 Tr. 17–18, 26)',
    source: { docCode: 'TL02', pageStart: 26 },
    officialOutcomes: [
      'Tạo được sản phẩm thủ công theo video hướng dẫn, ví dụ: gấp giấy, tạo đồ dùng tiện lợi cho gia đình,...',
    ],
    competencyRefs: [
      { code: 'NLd', label: 'Khai thác công cụ đa phương tiện tạo sản phẩm', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nâng cấp vai trò công cụ đa phương tiện từ quan sát thụ động (Lớp 3 tự nhiên, Lớp 4 lịch sử/văn hoá) sang làm theo hướng dẫn để tạo sản phẩm thực tế.',
    },
  },
  {
    id: 'th-5-f1',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    strandCode: 'Chủ đề F',
    strandTitle: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    grade: 5,
    title: 'Chơi và khám phá trong môi trường lập trình trực quan',
    source: { docCode: 'TL02', pageStart: 26, pageEnd: 27 },
    officialOutcomes: [
      'Nêu được ví dụ cụ thể mô tả các cấu trúc tuần tự, lặp, rẽ nhánh và sử dụng được các cấu trúc điều khiển này trong một số chương trình đơn giản.',
      'Sử dụng được biến nhớ và biểu thức trong một số chương trình đơn giản.',
      'Hợp tác được theo nhóm để viết kịch bản và chương trình thể hiện kịch bản.',
      'Chạy thử được chương trình.',
    ],
    competencyRefs: [
      { code: 'NLc', label: 'Thiết kế thuật toán tuần tự, lặp, rẽ nhánh & biến nhớ', source: { docCode: 'TL02', pageStart: 9, pageEnd: 10 } },
      { code: 'NLd', label: 'Tạo chương trình trò chơi đơn giản', source: { docCode: 'TL02', pageStart: 10 } },
      { code: 'NLe', label: 'Hợp tác theo nhóm viết kịch bản & chương trình', source: { docCode: 'TL02', pageStart: 10 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Đỉnh cao mạch lập trình cấp tiểu học (45% thời lượng Lớp 5): tích hợp 3 cấu trúc điều khiển cơ bản (tuần tự, lặp, rẽ nhánh), biến nhớ, biểu thức và làm việc nhóm.',
    },
  },

  // ======================== CÔNG NGHỆ — LỚP 3 ========================
  {
    id: 'cn-3-1',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 3,
    title: 'Tự nhiên và Công nghệ',
    source: { docCode: 'TL03', pageStart: 11 },
    officialOutcomes: [
      'Phân biệt được đối tượng tự nhiên và sản phẩm công nghệ.',
      'Nêu được tác dụng của một số sản phẩm công nghệ trong gia đình.',
      'Có ý thức giữ gìn sản phẩm công nghệ trong gia đình.',
    ],
    competencyRefs: [
      { code: '[a1.1]', label: 'Nhận ra sự khác biệt giữa môi trường tự nhiên & nhân tạo', source: { docCode: 'TL03', pageStart: 6 } },
      { code: '[a1.2]', label: 'Nêu vai trò của sản phẩm công nghệ trong gia đình', source: { docCode: 'TL03', pageStart: 6, pageEnd: 7 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Bài mở đầu bản chất công nghệ ở Lớp 3 (khớp mục "Bản chất của công nghệ" × Lớp 3 tại TL03 Tr. 10), tạo nền tảng phân biệt đối tượng tự nhiên với sản phẩm do con người tạo ra.',
    },
  },
  {
    id: 'cn-3-2',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 3,
    title: 'Sử dụng đèn học',
    source: { docCode: 'TL03', pageStart: 11 },
    officialOutcomes: [
      'Nêu được tác dụng và mô tả được các bộ phận chính của đèn học.',
      'Nhận biết được một số loại đèn học thông dụng.',
      'Xác định vị trí đặt đèn; bật, tắt, điều chỉnh được độ sáng của đèn học.',
      'Nhận biết và phòng tránh được những tình huống mất an toàn khi sử dụng đèn học.',
    ],
    competencyRefs: [
      { code: '[b1.1]', label: 'Mô tả thiết bị công nghệ phổ biến trong gia đình', source: { docCode: 'TL03', pageStart: 7 } },
      { code: '[c1.2]', label: 'Sử dụng sản phẩm công nghệ phổ biến trong gia đình', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Sản phẩm công nghệ gia đình gần gũi nhất với học sinh lớp 3, rèn cấu tạo – thao tác sử dụng – phòng tránh mất an toàn.',
    },
  },
  {
    id: 'cn-3-3',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 3,
    title: 'Sử dụng quạt điện',
    source: { docCode: 'TL03', pageStart: 12 },
    officialOutcomes: [
      'Nêu được tác dụng và mô tả được các bộ phận chính của quạt điện.',
      'Nhận biết được một số loại quạt điện thông dụng.',
      'Xác định vị trí đặt quạt; bật, tắt, điều chỉnh được tốc độ quạt phù hợp với yêu cầu sử dụng.',
      'Nhận biết và phòng tránh được những tình huống mất an toàn khi sử dụng quạt điện.',
    ],
    competencyRefs: [
      { code: '[c1.2]', label: 'Sử dụng đúng cách sản phẩm công nghệ gia đình', source: { docCode: 'TL03', pageStart: 8 } },
      { code: '[c1.3]', label: 'Phòng tránh tình huống nguy hiểm', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Củng cố mô hình tìm hiểu thiết bị điện gia dụng (tác dụng – bộ phận – sử dụng – an toàn) với thiết bị có bộ phận chuyển động cơ học.',
    },
  },
  {
    id: 'cn-3-4',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 3,
    title: 'Sử dụng máy thu thanh',
    source: { docCode: 'TL03', pageStart: 12 },
    officialOutcomes: [
      'Nêu được tác dụng của máy thu thanh.',
      'Dựa vào sơ đồ khối, mô tả được mối quan hệ đơn giản giữa đài phát thanh và máy thu thanh.',
      'Kể tên và nêu được nội dung phát thanh của một số chương trình phù hợp với lứa tuổi học sinh trên đài phát thanh.',
      'Chọn được kênh phát thanh, thay đổi âm lượng theo ý muốn.',
    ],
    competencyRefs: [
      { code: '[b1.1]', label: 'Mô tả thiết bị và sơ đồ khối truyền thông tin', source: { docCode: 'TL03', pageStart: 7 } },
      { code: '[c1.2]', label: 'Sử dụng máy thu thanh gia đình', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Đưa vào tư duy sơ đồ khối đơn giản (đài phát thanh – máy thu thanh) và chọn lọc chương trình phù hợp lứa tuổi.',
    },
  },
  {
    id: 'cn-3-5',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 3,
    title: 'Sử dụng máy thu hình',
    source: { docCode: 'TL03', pageStart: 12 },
    officialOutcomes: [
      'Trình bày được tác dụng của máy thu hình (ti vi) trong gia đình.',
      'Dựa vào sơ đồ khối, mô tả được mối quan hệ đơn giản giữa đài truyền hình và ti vi.',
      'Kể được tên và nêu được nội dung của một số kênh truyền hình phổ biến, phù hợp với học sinh.',
      'Lựa chọn được vị trí ngồi đảm bảo góc nhìn và khoảng cách hợp lí khi xem ti vi.',
      'Chọn được kênh, điều chỉnh được âm thanh của ti vi theo ý muốn.',
    ],
    competencyRefs: [
      { code: '[b1.1]', label: 'Mô tả quan hệ đài truyền hình – ti vi theo sơ đồ khối', source: { docCode: 'TL03', pageStart: 7 } },
      { code: '[c1.2]', label: 'Sử dụng ti vi đúng cách, bảo vệ sức khoẻ', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Tiếp nối mô hình sơ đồ khối từ máy thu thanh sang máy thu hình (ti vi), bổ sung yếu tố khoảng cách và góc nhìn an toàn.',
    },
  },
  {
    id: 'cn-3-6',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 3,
    title: 'An toàn với môi trường công nghệ trong gia đình',
    source: { docCode: 'TL03', pageStart: 12 },
    officialOutcomes: [
      'Nhận biết và phòng tránh được một số tình huống không an toàn (Ví dụ: các tình huống liên quan đến điện, nhiệt, khói, khí ga, các đồ vật sắc, nhọn,…) cho người từ môi trường công nghệ trong gia đình.',
      'Báo cho người lớn biết khi có sự cố, tình huống mất an toàn xảy ra.',
    ],
    competencyRefs: [
      { code: '[c1.3]', label: 'Nhận biết và phòng tránh tình huống nguy hiểm trong gia đình', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Tổng hợp các yếu tố an toàn (điện, nhiệt, khói, khí ga, vật sắc nhọn) ở Lớp 3, làm tiền đề cho sử dụng điện thoại & tủ lạnh an toàn ở Lớp 5.',
    },
  },
  {
    id: 'cn-3-7',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 3,
    title: 'Làm đồ dùng học tập',
    source: { docCode: 'TL03', pageStart: 12, pageEnd: 13 },
    officialOutcomes: [
      'Lựa chọn được vật liệu làm đồ dùng học tập đúng yêu cầu.',
      'Sử dụng được các dụng cụ để làm đồ dùng học tập đúng cách, an toàn.',
      'Làm được một đồ dùng học tập đơn giản theo các bước cho trước, đảm bảo yêu cầu về kĩ thuật, thẩm mĩ.',
    ],
    competencyRefs: [
      { code: '[a1.5]', label: 'Trình bày quy trình làm sản phẩm thủ công đơn giản', source: { docCode: 'TL03', pageStart: 7 } },
      { code: '[c1.1]', label: 'Thực hiện thao tác kĩ thuật đơn giản với dụng cụ', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Khởi đầu chuỗi thực hành thủ công kĩ thuật theo các bước cho trước, chọn vật liệu và dùng dụng cụ an toàn.',
    },
  },
  {
    id: 'cn-3-8',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 3,
    title: 'Làm biển báo giao thông',
    source: { docCode: 'TL03', pageStart: 13 },
    officialOutcomes: [
      'Nêu được ý nghĩa của một số biển báo giao thông.',
      'Lựa chọn được vật liệu phù hợp.',
      'Lựa chọn và sử dụng được dụng cụ đúng cách, an toàn để làm được một số biển báo giao thông quen thuộc dưới dạng mô hình theo các bước cho trước.',
      'Có ý thức tuân thủ các quy định khi tham gia giao thông.',
    ],
    competencyRefs: [
      { code: '[c1.1]', label: 'Lựa chọn vật liệu & sử dụng dụng cụ an toàn', source: { docCode: 'TL03', pageStart: 8 } },
      { code: '[e1.3]', label: 'Làm sản phẩm mô hình đơn giản theo hướng dẫn', source: { docCode: 'TL03', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Vận dụng kĩ năng thủ công tạo mô hình gắn với nhận biết và ý thức tuân thủ quy định giao thông.',
    },
  },
  {
    id: 'cn-3-9',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 3,
    title: 'Làm đồ chơi',
    source: { docCode: 'TL03', pageStart: 13 },
    officialOutcomes: [
      'Nhận biết và sử dụng an toàn một số đồ chơi đơn giản phù hợp với lứa tuổi.',
      'Làm được một đồ chơi đơn giản theo hướng dẫn.',
      'Tính toán được chi phí cho một đồ chơi đơn giản.',
    ],
    competencyRefs: [
      { code: '[e1.3]', label: 'Làm đồ vật đơn giản từ vật liệu thông dụng', source: { docCode: 'TL03', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Giới thiệu thao tác tính toán chi phí cho một đồ chơi đơn giản — nối trực tiếp sang chủ đề Làm đồ chơi dân gian ở Lớp 4.',
    },
  },

  // ======================== CÔNG NGHỆ — LỚP 4 ========================
  {
    id: 'cn-4-1',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 4,
    title: 'Hoa và cây cảnh trong đời sống',
    source: { docCode: 'TL03', pageStart: 13 },
    officialOutcomes: [
      'Nêu được lợi ích của hoa và cây cảnh đối với đời sống.',
      'Nhận biết được một số loại hoa và cây cảnh phổ biến.',
      'Có hứng thú với việc trồng, chăm sóc và bảo vệ hoa, cây cảnh.',
    ],
    competencyRefs: [
      { code: '[c1.4]', label: 'Nền tảng nhận biết để chăm sóc hoa và cây cảnh', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Chủ đề chuyên biệt về hoa và cây cảnh trong đời sống ở Lớp 4 (tạo cơ sở nhận biết trực tiếp cho bài thực hành Trồng hoa và cây cảnh trong chậu cùng lớp).',
      unverifiedOrGapNote:
        'TL03 không nêu mối liên hệ tiên quyết giữa thiết bị điện gia dụng Lớp 3 với chủ đề hoa và cây cảnh Lớp 4; hệ thống không tự tạo đường nối xuyên lớp ở nhánh này.',
    },
  },
  {
    id: 'cn-4-2',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 4,
    title: 'Trồng hoa và cây cảnh trong chậu',
    source: { docCode: 'TL03', pageStart: 13, pageEnd: 14 },
    officialOutcomes: [
      'Trình bày được đặc điểm của một số loại chậu trồng hoa và cây cảnh.',
      'Nêu được một số loại giá thể dùng để trồng hoa và cây cảnh trong chậu.',
      'Tóm tắt được nội dung các bước gieo hạt, trồng cây con trong chậu.',
      'Mô tả được các công việc chủ yếu để chăm sóc một số loại hoa và cây cảnh phổ biến.',
      'Thực hiện được việc gieo hạt trong chậu.',
      'Sử dụng được một số dụng cụ trồng hoa, cây cảnh đơn giản.',
      'Trồng và chăm sóc được một số loại hoa và cây cảnh trong chậu.',
    ],
    competencyRefs: [
      { code: '[c1.4]', label: 'Thực hiện các công việc chăm sóc hoa và cây cảnh', source: { docCode: 'TL03', pageStart: 8 } },
      { code: '[c1.1]', label: 'Sử dụng dụng cụ trồng, chăm sóc cây đơn giản', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Chủ đề thực hành trọng tâm của Mạch Công nghệ và đời sống ở Lớp 4 (về quy trình gieo hạt, chọn giá thể, chậu và chăm sóc cây).',
      unverifiedOrGapNote:
        'Trong bảng Nội dung khái quát TL03 Tr. 10, mạch "Nông nghiệp" chỉ đánh dấu × từ Lớp 7; ở tiểu học nội dung trồng hoa/cây cảnh được xếp trong "Công nghệ và đời sống".',
    },
  },
  {
    id: 'cn-4-3',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 4,
    title: 'Lắp ghép mô hình kĩ thuật',
    source: { docCode: 'TL03', pageStart: 14 },
    officialOutcomes: [
      'Kể tên, nhận biết được các chi tiết của bộ lắp ghép mô hình kĩ thuật.',
      'Lựa chọn và sử dụng được một số dụng cụ và chi tiết để lắp ghép được một số mô hình kĩ thuật đơn giản.',
    ],
    competencyRefs: [
      { code: '[c1.1]', label: 'Sử dụng dụng cụ & chi tiết lắp ghép kĩ thuật', source: { docCode: 'TL03', pageStart: 8 } },
      { code: '[a1.5]', label: 'Thực hiện quy trình lắp ghép mô hình đơn giản', source: { docCode: 'TL03', pageStart: 7 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Bước chuyển từ làm thủ công bằng vật liệu giấy/bìa (Lớp 3) sang sử dụng bộ chi tiết kĩ thuật tiêu chuẩn để lắp ghép mô hình — nền tảng trực tiếp cho mô hình xe điện, điện gió, điện mặt trời ở Lớp 5.',
    },
  },
  {
    id: 'cn-4-4',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 4,
    title: 'Làm đồ chơi dân gian',
    source: { docCode: 'TL03', pageStart: 14 },
    officialOutcomes: [
      'Nhận biết và sử dụng được một số đồ chơi dân gian phù hợp với lứa tuổi.',
      'Làm được đồ chơi dân gian phù hợp với lứa tuổi theo hướng dẫn.',
      'Tính toán chi phí cho một đồ chơi dân gian tự làm.',
    ],
    competencyRefs: [
      { code: '[e1.3]', label: 'Làm đồ chơi dân gian theo hướng dẫn', source: { docCode: 'TL03', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Tiếp nối trực tiếp nội dung Làm đồ chơi & tính chi phí ở Lớp 3 với đối tượng đồ chơi dân gian mang tính văn hoá truyền thống.',
    },
  },

  // ======================== CÔNG NGHỆ — LỚP 5 ========================
  {
    id: 'cn-5-1',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 5,
    title: 'Vai trò của công nghệ',
    source: { docCode: 'TL03', pageStart: 14 },
    officialOutcomes: [
      'Trình bày được vai trò của sản phẩm công nghệ trong đời sống.',
      'Nhận biết được những mặt trái khi sử dụng công nghệ.',
    ],
    competencyRefs: [
      { code: '[a1.2]', label: 'Nêu vai trò sản phẩm công nghệ trong đời sống', source: { docCode: 'TL03', pageStart: 6, pageEnd: 7 } },
      { code: '[d1.1]-[d1.2]', label: 'Bước đầu nhận xét đa chiều về sản phẩm công nghệ', source: { docCode: 'TL03', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Khái quát vai trò của sản phẩm công nghệ và bổ sung góc nhìn phản biện về "mặt trái khi sử dụng công nghệ", nâng tầm nhận thức từ Lớp 3.',
    },
  },
  {
    id: 'cn-5-2',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 5,
    title: 'Nhà sáng chế',
    source: { docCode: 'TL03', pageStart: 15 },
    officialOutcomes: [
      'Nêu được vai trò của sáng chế trong đời sống và sự phát triển của công nghệ.',
      'Tóm tắt được thông tin về một số nhà sáng chế nổi bật trong lịch sử loài người.',
      'Nêu được lịch sử sáng chế ra sản phẩm công nghệ tiêu biểu.',
      'Nêu được một số đức tính cần có để trở thành nhà sáng chế.',
    ],
    competencyRefs: [
      { code: '[a1.3]', label: 'Kể về nhà sáng chế tiêu biểu & sản phẩm sáng chế', source: { docCode: 'TL03', pageStart: 7 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Cụ thể hoá trực tiếp chỉ báo năng lực [a1.3] ở cấp tiểu học về lịch sử sáng chế và phẩm chất của nhà sáng chế.',
    },
  },
  {
    id: 'cn-5-3',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 5,
    title: 'Tìm hiểu thiết kế',
    source: { docCode: 'TL03', pageStart: 15 },
    officialOutcomes: [
      'Nhận thức được muốn tạo ra sản phẩm công nghệ cần phải thiết kế; thiết kế là một quá trình sáng tạo.',
      'Kể được tên các công việc chính khi thiết kế.',
      'Vẽ phác thảo, nêu được ý tưởng thiết kế một sản phẩm công nghệ đơn giản.',
      'Thiết kế được một sản phẩm thủ công kĩ thuật đơn giản theo hướng dẫn.',
    ],
    competencyRefs: [
      { code: '[b1.2]', label: 'Phác thảo bằng hình vẽ ý tưởng thiết kế đơn giản', source: { docCode: 'TL03', pageStart: 8 } },
      { code: '[e1.1]-[e1.3]', label: 'Nhận thức quy trình thiết kế & thiết kế sản phẩm đơn giản', source: { docCode: 'TL03', pageStart: 9 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nội dung duy nhất ở tiểu học được đánh dấu × ở mục "Thiết kế kĩ thuật" trên bảng khái quát (TL03 Tr. 10), kết nối tư duy thiết kế với thực hành thủ công kĩ thuật.',
    },
  },
  {
    id: 'cn-5-4',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 5,
    title: 'Sử dụng điện thoại',
    source: { docCode: 'TL03', pageStart: 15 },
    officialOutcomes: [
      'Trình bày được tác dụng của điện thoại; nhận biết được các bộ phận cơ bản của điện thoại; nhận biết được các biểu tượng thể hiện trạng thái và chức năng hoạt động của điện thoại.',
      'Ghi nhớ, thực hiện được cuộc gọi tới các số điện thoại của người thân và các số điện thoại khẩn cấp khi cần thiết.',
      'Sử dụng điện thoại an toàn, tiết kiệm, hiệu quả và phù hợp với quy tắc giao tiếp.',
    ],
    competencyRefs: [
      { code: '[b1.1]', label: 'Mô tả thiết bị & biểu tượng chức năng của điện thoại', source: { docCode: 'TL03', pageStart: 7 } },
      { code: '[c1.2]-[c1.3]', label: 'Sử dụng điện thoại an toàn, gọi số khẩn cấp', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở rộng tuyến sử dụng sản phẩm công nghệ gia đình từ Lớp 3 sang thiết bị liên lạc cá nhân gắn với an toàn khẩn cấp và quy tắc giao tiếp.',
    },
  },
  {
    id: 'cn-5-5',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    strandCode: 'Mạch 1',
    strandTitle: 'Công nghệ và đời sống',
    grade: 5,
    title: 'Sử dụng tủ lạnh',
    source: { docCode: 'TL03', pageStart: 15 },
    officialOutcomes: [
      'Trình bày được tác dụng của tủ lạnh trong gia đình.',
      'Nhận biết được vị trí, vai trò các khoang khác nhau trong tủ lạnh.',
      'Thực hiện được việc sắp xếp, bảo quản thực phẩm trong tủ lạnh đúng cách, an toàn.',
      'Nhận ra được một số biểu hiện bất thường của tủ lạnh trong quá trình sử dụng.',
    ],
    competencyRefs: [
      { code: '[c1.2]', label: 'Sử dụng tủ lạnh đúng cách trong gia đình', source: { docCode: 'TL03', pageStart: 8 } },
      { code: '[c1.3]', label: 'Nhận biết biểu hiện bất thường, bảo đảm an toàn', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Tiếp nối tuyến thiết bị công nghệ gia đình từ Lớp 3 với cấp độ vận hành sâu hơn (phân loại khoang, bảo quản thực phẩm và phát hiện bất thường).',
    },
  },
  {
    id: 'cn-5-6',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 5,
    title: 'Lắp ráp mô hình xe điện chạy bằng pin',
    source: { docCode: 'TL03', pageStart: 15, pageEnd: 16 },
    officialOutcomes: [
      'Kể tên, nhận biết được các chi tiết của bộ lắp ghép mô hình xe điện chạy bằng pin.',
      'Lắp ráp, vận hành được mô hình xe điện chạy bằng pin.',
    ],
    competencyRefs: [
      { code: '[c1.1]', label: 'Thao tác lắp ráp, vận hành mô hình chạy bằng pin', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Nâng cấp từ mô hình kĩ thuật tĩnh ở Lớp 4 sang mô hình có nguồn điện pin và khả năng vận hành chuyển động.',
    },
  },
  {
    id: 'cn-5-7',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 5,
    title: 'Lắp ráp mô hình máy phát điện gió',
    source: { docCode: 'TL03', pageStart: 16 },
    officialOutcomes: [
      'Mô tả được cách tạo ra điện từ gió.',
      'Nhận biết và mô tả được các bộ phận chính của mô hình máy phát điện gió.',
      'Lắp ráp được mô hình máy phát điện gió.',
      'Kiểm tra được hoạt động của mô hình với các tốc độ gió khác nhau.',
    ],
    competencyRefs: [
      { code: '[c1.1]', label: 'Lắp ráp & kiểm tra hoạt động mô hình điện gió', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Mở rộng từ lắp ghép mô hình đơn giản (Lớp 4) sang mô hình chuyển hoá năng lượng gió kèm bước kiểm tra hoạt động theo tốc độ gió.',
    },
  },
  {
    id: 'cn-5-8',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    strandCode: 'Mạch 2',
    strandTitle: 'Thủ công kĩ thuật',
    grade: 5,
    title: 'Lắp ráp mô hình điện mặt trời',
    source: { docCode: 'TL03', pageStart: 16 },
    officialOutcomes: [
      'Mô tả được cách tạo ra điện từ ánh sáng mặt trời.',
      'Nhận biết và mô tả được các bộ phận chính của mô hình điện dùng năng lượng mặt trời.',
      'Lắp ráp được mô hình điện mặt trời.',
      'Kiểm tra được hoạt động của mô hình với những độ sáng mặt trời khác nhau.',
    ],
    competencyRefs: [
      { code: '[c1.1]', label: 'Lắp ráp & kiểm tra mô hình năng lượng mặt trời', source: { docCode: 'TL03', pageStart: 8 } },
    ],
    systemAnalysis: {
      roleInGrade:
        'Cùng với mô hình điện gió, nối tiếp kĩ năng lắp ghép từ Lớp 4 lên chủ đề năng lượng tái tạo và kiểm thử mô hình theo điều kiện ánh sáng.',
    },
  },
];

/**
 * CHỈ tạo đường liên kết (edge) khi có căn cứ rõ ràng từ văn bản gốc TL02 / TL03.
 * Các nội dung không có căn cứ liên thông trực tiếp giữa các lớp (ví dụ: Hoa và cây cảnh Lớp 4) KHÔNG có edge suy diễn.
 */
export const PROGRESSION_EDGES: ProgressionEdge[] = [
  // Tin học — Chủ đề A
  {
    id: 'e-th-a-1',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    fromNodeId: 'th-3-a2',
    toNodeId: 'th-4-a1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ nhận diện các thành phần cơ bản bên ngoài của máy tính (Lớp 3) mở rộng sang khái niệm phần cứng, phần mềm và quan hệ phụ thuộc lẫn nhau (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 19, pageEnd: 22 },
  },
  {
    id: 'e-th-a-2',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    fromNodeId: 'th-3-a3',
    toNodeId: 'th-4-a2',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa trực tiếp cách đặt ngón tay ở 3 hàng phím chữ (Lớp 3) để mở rộng sang hàng phím số, giải thích lợi ích và gõ đúng đoạn văn bản ~50 từ (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 19, pageEnd: 22 },
  },
  {
    id: 'e-th-a-3',
    subjectId: 'tin-hoc',
    strandId: 'th-a',
    fromNodeId: 'th-4-a1',
    toNodeId: 'th-5-a1',
    relationType: 'expanded',
    evidenceBasis:
      'Trên nền hiểu biết phần cứng và phần mềm (Lớp 4), tổng hợp khả năng ứng dụng máy tính để học tập, hợp tác và tạo sản phẩm số (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 22, pageEnd: 25 },
  },

  // Tin học — Chủ đề B
  {
    id: 'e-th-b-1',
    subjectId: 'tin-hoc',
    strandId: 'th-b',
    fromNodeId: 'th-3-b1',
    toNodeId: 'th-4-b1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ nhận biết trang web trên Internet và thông tin không phù hợp lứa tuổi (Lớp 3) mở rộng sang phân biệt 4 loại thông tin trên trang web (thêm siêu văn bản) và giải thích tác hại truy cập sai (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 19, pageEnd: 23 },
  },
  {
    id: 'e-th-b-2',
    subjectId: 'tin-hoc',
    strandId: 'th-b',
    fromNodeId: 'th-4-b1',
    toNodeId: 'th-5-b1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ nhận biết thông tin trên trang web (Lớp 4) phát triển thành kĩ năng tìm kiếm thông tin có ích trên website cho trước và chia sẻ hợp tác nhóm (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 22, pageEnd: 25 },
  },

  // Tin học — Chủ đề C (2 nhánh song song)
  {
    id: 'e-th-c-1',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    fromNodeId: 'th-3-c1',
    toNodeId: 'th-4-c1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ nguyên lí sắp xếp để tìm đúng và nhanh (Lớp 3) mở rộng sang xác định từ khoá và dùng máy tìm kiếm trên Internet (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 20, pageEnd: 23 },
  },
  {
    id: 'e-th-c-2',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    fromNodeId: 'th-4-c1',
    toNodeId: 'th-5-c1',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa kĩ năng tìm kiếm thông tin trên Internet (Lớp 4) để giải thích tầm quan trọng, chọn lọc thông tin phù hợp và hợp tác giải quyết vấn đề (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 23, pageEnd: 25 },
  },
  {
    id: 'e-th-c-3',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    fromNodeId: 'th-3-c2',
    toNodeId: 'th-4-c2',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa thao tác tạo/xoá/đổi tên thư mục (Lớp 3) để bổ sung thao tác với tệp, di chuyển và sao chép trong cấu trúc cây thư mục (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 20, pageEnd: 23 },
  },
  {
    id: 'e-th-c-4',
    subjectId: 'tin-hoc',
    strandId: 'th-c',
    fromNodeId: 'th-4-c2',
    toNodeId: 'th-5-c2',
    relationType: 'inherited',
    evidenceBasis:
      'Từ tổ chức cây thư mục (Lớp 4) nâng lên tự tạo cấu trúc cây hợp lí và dùng công cụ tìm kiếm tệp/thư mục trên máy tính (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 23, pageEnd: 25 },
  },

  // Tin học — Chủ đề D
  {
    id: 'e-th-d-1',
    subjectId: 'tin-hoc',
    strandId: 'th-d',
    fromNodeId: 'th-3-d1',
    toNodeId: 'th-4-d1',
    relationType: 'expanded',
    evidenceBasis:
      'Cùng chủ đề Đạo đức, pháp luật và văn hoá trong môi trường số: mở rộng từ bảo vệ thông tin cá nhân (Lớp 3) sang bản quyền sử dụng phần mềm (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 17, pageEnd: 23 },
  },
  {
    id: 'e-th-d-2',
    subjectId: 'tin-hoc',
    strandId: 'th-d',
    fromNodeId: 'th-4-d1',
    toNodeId: 'th-5-d1',
    relationType: 'expanded',
    evidenceBasis:
      'Phát triển từ bản quyền sử dụng phần mềm (Lớp 4) sang bản quyền nội dung thông tin, tính hợp lệ khi truy cập, bảo mật và tôn trọng riêng tư (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 23, pageEnd: 26 },
  },

  // Tin học — Chủ đề E
  {
    id: 'e-th-e-1',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    fromNodeId: 'th-3-e1',
    toNodeId: 'th-4-e1',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa trực tiếp làm quen bài trình chiếu 1 trang không dấu (Lớp 3) để tạo bài trình chiếu ~4 trang có định dạng chữ, gạch đầu dòng và hiệu ứng chuyển trang (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 20, pageEnd: 23 },
  },
  {
    id: 'e-th-e-2',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    fromNodeId: 'th-4-e2',
    toNodeId: 'th-5-e1',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa trực tiếp "Tập soạn thảo văn bản" (Lớp 4) lên "Thực hành soạn thảo văn bản" (Lớp 5) với thao tác thành thạo và định dạng kí tự.',
    evidenceSource: { docCode: 'TL02', pageStart: 23, pageEnd: 26 },
  },
  {
    id: 'e-th-e-3',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    fromNodeId: 'th-3-e2',
    toNodeId: 'th-4-e3',
    relationType: 'expanded',
    evidenceBasis:
      'Cùng nhánh chủ đề con lựa chọn sử dụng công cụ đa phương tiện: mở rộng từ tìm hiểu thế giới tự nhiên (Lớp 3) sang tìm hiểu lịch sử, văn hoá (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 18, pageEnd: 24 },
  },
  {
    id: 'e-th-e-4',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    fromNodeId: 'th-4-e3',
    toNodeId: 'th-5-e3',
    relationType: 'expanded',
    evidenceBasis:
      'Phát triển việc dùng công cụ đa phương tiện từ quan sát, kể lại thông tin (Lớp 4) sang hỗ trợ tạo sản phẩm thủ công theo video hướng dẫn (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 24, pageEnd: 26 },
  },
  {
    id: 'e-th-e-5',
    subjectId: 'tin-hoc',
    strandId: 'th-e',
    fromNodeId: 'th-3-e3',
    toNodeId: 'th-4-e4',
    relationType: 'expanded',
    evidenceBasis:
      'Cùng nhánh chủ đề con sử dụng phần mềm luyện tập thao tác thiết bị: từ thao tác chuột (Lớp 3) sang luyện gõ bàn phím với Shift, dấu, số (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 21, pageEnd: 24 },
  },

  // Tin học — Chủ đề F
  {
    id: 'e-th-f-1',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    fromNodeId: 'th-3-f1',
    toNodeId: 'th-4-f1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ diễn đạt công việc theo các bước và điều kiện "Nếu... Thì..." (Lớp 3) chuyển sang diễn tả ý tưởng theo từng bước trong môi trường lập trình trực quan (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 21, pageEnd: 24 },
  },
  {
    id: 'e-th-f-2',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    fromNodeId: 'th-3-f2',
    toNodeId: 'th-4-f1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ xác định nhiệm vụ và thực hiện với máy tính (Lớp 3) nâng lên thiết lập chương trình điều khiển nhân vật trên màn hình (Lớp 4).',
    evidenceSource: { docCode: 'TL02', pageStart: 22, pageEnd: 24 },
  },
  {
    id: 'e-th-f-3',
    subjectId: 'tin-hoc',
    strandId: 'th-f',
    fromNodeId: 'th-4-f1',
    toNodeId: 'th-5-f1',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa trực tiếp môi trường lập trình trực quan (Lớp 4) để bổ sung cấu trúc tuần tự, lặp, rẽ nhánh, biến nhớ, biểu thức và hợp tác viết kịch bản nhóm (Lớp 5).',
    evidenceSource: { docCode: 'TL02', pageStart: 24, pageEnd: 27 },
  },

  // Công nghệ — Mạch 1 (chỉ nối những nội dung có liên hệ xác minh được giữa Lớp 3 và Lớp 5)
  {
    id: 'e-cn-1-1',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    fromNodeId: 'cn-3-1',
    toNodeId: 'cn-5-1',
    relationType: 'expanded',
    evidenceBasis:
      'Từ phân biệt đối tượng tự nhiên và tác dụng sản phẩm công nghệ gia đình (Lớp 3) mở rộng sang khái quát vai trò và nhận biết mặt trái khi sử dụng công nghệ (Lớp 5).',
    evidenceSource: { docCode: 'TL03', pageStart: 11, pageEnd: 14 },
  },
  {
    id: 'e-cn-1-2',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    fromNodeId: 'cn-3-6',
    toNodeId: 'cn-5-4',
    relationType: 'expanded',
    evidenceBasis:
      'Kế thừa nguyên tắc sử dụng an toàn các sản phẩm công nghệ trong gia đình (Lớp 3) sang sử dụng điện thoại an toàn, tiết kiệm, gọi số khẩn cấp (Lớp 5).',
    evidenceSource: { docCode: 'TL03', pageStart: 12, pageEnd: 15 },
  },
  {
    id: 'e-cn-1-3',
    subjectId: 'cong-nghe',
    strandId: 'cn-1',
    fromNodeId: 'cn-3-6',
    toNodeId: 'cn-5-5',
    relationType: 'expanded',
    evidenceBasis:
      'Từ phòng tránh tình huống mất an toàn với thiết bị gia đình (Lớp 3) mở rộng sang sử dụng, bảo quản thực phẩm và phát hiện bất thường của tủ lạnh (Lớp 5).',
    evidenceSource: { docCode: 'TL03', pageStart: 12, pageEnd: 15 },
  },

  // Công nghệ — Mạch 2 (Thủ công kĩ thuật — liên thông rõ qua Lớp 3 -> 4 -> 5)
  {
    id: 'e-cn-2-1',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    fromNodeId: 'cn-3-9',
    toNodeId: 'cn-4-4',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa trực tiếp quy trình làm đồ chơi theo hướng dẫn và tính toán chi phí sản phẩm (Lớp 3) sang làm đồ chơi dân gian và tính chi phí (Lớp 4).',
    evidenceSource: { docCode: 'TL03', pageStart: 13, pageEnd: 14 },
  },
  {
    id: 'e-cn-2-2',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    fromNodeId: 'cn-3-7',
    toNodeId: 'cn-4-3',
    relationType: 'expanded',
    evidenceBasis:
      'Từ thao tác dụng cụ thủ công và làm sản phẩm theo các bước cho trước (Lớp 3) nâng lên lựa chọn dụng cụ và chi tiết lắp ghép mô hình kĩ thuật đơn giản (Lớp 4).',
    evidenceSource: { docCode: 'TL03', pageStart: 12, pageEnd: 14 },
  },
  {
    id: 'e-cn-2-3',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    fromNodeId: 'cn-4-3',
    toNodeId: 'cn-5-6',
    relationType: 'inherited',
    evidenceBasis:
      'Kế thừa kĩ năng nhận biết chi tiết và lắp ghép mô hình kĩ thuật (Lớp 4) để lắp ráp và vận hành mô hình xe điện chạy bằng pin (Lớp 5).',
    evidenceSource: { docCode: 'TL03', pageStart: 14, pageEnd: 16 },
  },
  {
    id: 'e-cn-2-4',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    fromNodeId: 'cn-4-3',
    toNodeId: 'cn-5-7',
    relationType: 'expanded',
    evidenceBasis:
      'Mở rộng kĩ năng lắp ghép mô hình kĩ thuật (Lớp 4) sang lắp ráp và kiểm tra mô hình máy phát điện gió theo các tốc độ gió (Lớp 5).',
    evidenceSource: { docCode: 'TL03', pageStart: 14, pageEnd: 16 },
  },
  {
    id: 'e-cn-2-5',
    subjectId: 'cong-nghe',
    strandId: 'cn-2',
    fromNodeId: 'cn-4-3',
    toNodeId: 'cn-5-8',
    relationType: 'expanded',
    evidenceBasis:
      'Mở rộng kĩ năng lắp ghép mô hình kĩ thuật (Lớp 4) sang lắp ráp và kiểm tra mô hình điện mặt trời theo độ sáng (Lớp 5).',
    evidenceSource: { docCode: 'TL03', pageStart: 14, pageEnd: 16 },
  },
];

export function formatSourceRef(ref: SourceRef): string {
  if (ref.pageEnd && ref.pageEnd !== ref.pageStart) {
    return `${ref.docCode} – Trang ${ref.pageStart}–${ref.pageEnd}`;
  }
  return `${ref.docCode} – Trang ${ref.pageStart}`;
}
