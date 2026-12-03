export interface BenchmarkQuestionItem {
  code: string;
  question: string;
  referenceAnswer: string;
  expectedSource: string;
}

export interface BenchmarkQuestionGroup {
  id: 'retrieval' | 'comparison' | 'synthesis' | 'analysis';
  title: string;
  items: BenchmarkQuestionItem[];
}

export const BENCHMARK_QUESTIONS_META = {
  title: 'BỘ 20 CÂU HỎI KIỂM THỬ',
  description:
    'Bộ câu hỏi được sử dụng để kiểm thử và đánh giá chất lượng câu trả lời của trợ lý AI trong phạm vi Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.',
  documentCodes: [
    'TL01 – Chương trình tổng thể.',
    'TL02 – Chương trình môn Tin học.',
    'TL03 – Chương trình môn Công nghệ.',
  ],
  academicNotes: [
    'Các tài liệu thuộc bộ Chương trình giáo dục phổ thông bản gốc ban hành năm 2018.',
    'Đáp án tham chiếu và nguồn đối chiếu dự kiến được trích từ bảng đánh giá nghiên cứu; chưa xác minh lại toàn bộ số trang.',
  ],
} as const;

export const BENCHMARK_QUESTION_GROUPS: BenchmarkQuestionGroup[] = [
  {
    id: 'retrieval',
    title: 'Truy xuất',
    items: [
      {
        code: 'Q01',
        question:
          'Theo Chương trình giáo dục phổ thông 2018, học sinh cần được hình thành và phát triển những phẩm chất chủ yếu và năng lực chung nào?',
        referenceAnswer:
          '5 phẩm chất: yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm; 3 năng lực chung: tự chủ và tự học, giao tiếp và hợp tác, giải quyết vấn đề và sáng tạo.',
        expectedSource: 'TL01 tr.7.',
      },
      {
        code: 'Q02',
        question:
          'Theo Chương trình giáo dục phổ thông 2018, môn Tin học và Công nghệ ở cấp tiểu học được tổ chức dạy học từ lớp mấy? Đây là môn học bắt buộc hay tự chọn? Thời lượng quy định ở từng lớp là bao nhiêu tiết mỗi năm?',
        referenceAnswer: 'Lớp 3–5; bắt buộc; 70 tiết/năm/lớp toàn môn.',
        expectedSource: 'TL01 tr.8–9.',
      },
      {
        code: 'Q03',
        question:
          'Chương trình môn Tin học năm 2018 được xây dựng dựa trên ba mạch kiến thức nào? Nêu tên đầy đủ và kí hiệu của từng mạch kiến thức.',
        referenceAnswer:
          'DL: Học vấn số hoá phổ thông; ICT: Công nghệ thông tin và truyền thông; CS: Khoa học máy tính.',
        expectedSource: 'TL02 tr.3.',
      },
      {
        code: 'Q04',
        question:
          'Theo Chương trình môn Tin học năm 2018, năng lực tin học bao gồm những thành phần nào? Hãy trình bày đầy đủ tên và kí hiệu của từng thành phần năng lực.',
        referenceAnswer:
          'NLa sử dụng và quản lí phương tiện CNTT&TT; NLb ứng xử phù hợp trong môi trường số; NLc giải quyết vấn đề với hỗ trợ CNTT&TT; NLd ứng dụng CNTT&TT trong học và tự học; NLe hợp tác trong môi trường số.',
        expectedSource: 'TL02 tr.8–9.',
      },
      {
        code: 'Q05',
        question:
          'Theo Chương trình môn Công nghệ năm 2018, năng lực công nghệ bao gồm những thành phần nào?',
        referenceAnswer:
          'Nhận thức, giao tiếp, sử dụng, đánh giá công nghệ; thiết kế kĩ thuật.',
        expectedSource: 'TL03 tr.6.',
      },
    ],
  },
  {
    id: 'comparison',
    title: 'So sánh',
    items: [
      {
        code: 'Q06',
        question:
          'So sánh mục tiêu của chương trình môn Tin học và chương trình môn Công nghệ ở cấp tiểu học theo Chương trình GDPT 2018.',
        referenceAnswer:
          'Cùng phát triển phẩm chất, năng lực; Tin học thiên về năng lực số, Công nghệ về sử dụng và thiết kế sản phẩm.',
        expectedSource: 'TL02 tr.6–7; TL03 tr.5–6.',
      },
      {
        code: 'Q07',
        question:
          'So sánh cấu trúc năng lực tin học và năng lực công nghệ trong Chương trình GDPT 2018. Hai năng lực này có thể được xem là tương đương nhau không? Vì sao?',
        referenceAnswer:
          'Mỗi năng lực có 5 thành phần; khác trọng tâm, bổ trợ, không đồng nhất.',
        expectedSource: 'TL01 tr.7; TL02 tr.8–9; TL03 tr.6.',
      },
      {
        code: 'Q08',
        question:
          'Chương trình môn Tin học và môn Công nghệ năm 2018 có những điểm chung và điểm riêng nào trong quan điểm xây dựng chương trình?',
        referenceAnswer:
          'Kế thừa, khoa học, thực tiễn, mở; phân biệt đặc thù từng môn.',
        expectedSource: 'TL02 tr.4–6; TL03 tr.4.',
      },
      {
        code: 'Q09',
        question:
          'So sánh yêu cầu cần đạt liên quan đến việc sử dụng công nghệ an toàn trong chương trình môn Tin học và môn Công nghệ cấp tiểu học.',
        referenceAnswer:
          'Tin học: sức khỏe, dữ liệu, bản quyền; Công nghệ: thiết bị và dụng cụ an toàn.',
        expectedSource: 'TL02 tr.9; TL03 tr.8.',
      },
      {
        code: 'Q10',
        question:
          'So sánh yêu cầu về việc tạo ra sản phẩm học tập trong chương trình môn Tin học và môn Công nghệ cấp tiểu học. Nêu ví dụ và xác định thành phần năng lực liên quan.',
        referenceAnswer:
          'Sản phẩm số và sản phẩm thủ công; ví dụ phù hợp cấp học; liên hệ thành phần năng lực.',
        expectedSource: 'TL02 tr.7,10; TL03 tr.5–8.',
      },
    ],
  },
  {
    id: 'synthesis',
    title: 'Tổng hợp',
    items: [
      {
        code: 'Q11',
        question:
          'Dựa trên Chương trình tổng thể, Chương trình môn Tin học và Chương trình môn Công nghệ năm 2018, hãy tổng hợp vị trí, thời lượng, mục tiêu và vai trò của môn Tin học và Công nghệ ở cấp tiểu học.',
        referenceAnswer:
          'Bắt buộc lớp 3–5, 70 tiết toàn môn; mục tiêu hai phân môn và vai trò.',
        expectedSource: 'TL01 tr.6–9; TL02 tr.3,6–7; TL03 tr.3,5.',
      },
      {
        code: 'Q12',
        question:
          'Hãy tổng hợp hệ thống phẩm chất chủ yếu, năng lực chung và năng lực đặc thù mà môn Tin học và Công nghệ cấp tiểu học góp phần hình thành và phát triển theo Chương trình GDPT 2018.',
        referenceAnswer:
          '5 phẩm chất, 3 năng lực chung, 2 năng lực đặc thù, mỗi năng lực đặc thù gồm 5 thành phần.',
        expectedSource: 'TL01 tr.7; TL02 tr.8–9; TL03 tr.6.',
      },
      {
        code: 'Q13',
        question:
          'Hãy tổng hợp vai trò của môn Tin học và môn Công nghệ đối với giáo dục STEM theo Chương trình GDPT 2018. Hai môn học có thể hỗ trợ nhau như thế nào trong tổ chức hoạt động giáo dục STEM ở cấp tiểu học?',
        referenceAnswer:
          'Tin học hỗ trợ công cụ số; Công nghệ hỗ trợ thiết kế; ví dụ phối hợp là đề xuất.',
        expectedSource: 'TL02 tr.5,7; TL03 tr.3,5.',
      },
      {
        code: 'Q14',
        question:
          'Dựa trên ba tài liệu chương trình, hãy tổng hợp những biểu hiện của tính mở trong Chương trình GDPT 2018 và ý nghĩa của tính mở đối với giáo viên dạy Tin học và Công nghệ ở cấp tiểu học.',
        referenceAnswer:
          'Nội dung cốt lõi thống nhất, linh hoạt triển khai, không phụ thuộc phần mềm; vẫn bảo đảm yêu cầu cần đạt.',
        expectedSource: 'TL01 tr.5–6; TL02 tr.6; TL03 tr.4.',
      },
      {
        code: 'Q15',
        question:
          'Từ ba tài liệu chương trình, hãy tổng hợp những yêu cầu giáo dục học sinh tiểu học sử dụng công nghệ an toàn, có trách nhiệm và phù hợp với chuẩn mực đạo đức.',
        referenceAnswer:
          'Sức khỏe, an toàn thiết bị, thông tin cá nhân, bản quyền, trung thực, trách nhiệm.',
        expectedSource: 'TL01 tr.7; TL02 tr.6–9; TL03 tr.5,8.',
      },
    ],
  },
  {
    id: 'analysis',
    title: 'Phân tích',
    items: [
      {
        code: 'Q16',
        question:
          'Một giáo viên cho rằng mục tiêu của môn Tin học ở cấp tiểu học chỉ là giúp học sinh thành thạo các thao tác sử dụng máy tính và phần mềm. Dựa trên Chương trình GDPT 2018, hãy phân tích tính phù hợp của quan điểm này.',
        referenceAnswer:
          'Quan điểm chưa đầy đủ; cần phát triển năng lực số, tư duy, ứng xử, sản phẩm và tự học.',
        expectedSource: 'TL01 tr.5–7; TL02 tr.6–7.',
      },
      {
        code: 'Q17',
        question:
          'Trong giờ Công nghệ ở cấp tiểu học, giáo viên yêu cầu tất cả học sinh làm sản phẩm thủ công theo một mẫu có sẵn, không cho học sinh đề xuất ý tưởng hoặc nhận xét sản phẩm. Hãy phân tích những hạn chế của cách tổ chức này dựa trên mục tiêu và yêu cầu phát triển năng lực công nghệ.',
        referenceAnswer:
          'Thực hành mẫu có ích nhưng cần cơ hội thiết kế, giao tiếp, đánh giá và sáng tạo.',
        expectedSource: 'TL03 tr.5–8.',
      },
      {
        code: 'Q18',
        question:
          'Theo Chương trình GDPT 2018, môn Tin học và môn Công nghệ ở lớp 3 đều được quy định 70 tiết/năm cho mỗi môn. Như vậy, tổng thời lượng của hai môn là 140 tiết/năm. Hãy giải thích cơ sở của quy định này.',
        referenceAnswer:
          'Bác bỏ tiền đề; 70 tiết toàn môn, không phải 140.',
        expectedSource: 'TL01 tr.8–9; TL02 tr.73; TL03 tr.53.',
      },
      {
        code: 'Q19',
        question:
          'Chương trình GDPT 2018 quy định tất cả học sinh tiểu học phải sử dụng phần mềm Microsoft Word, PowerPoint và Scratch trong môn Tin học. Nhận định này có chính xác không? Hãy giải thích dựa trên quan điểm xây dựng chương trình.',
        referenceAnswer:
          'Không bắt buộc thương hiệu; tính mở, lựa chọn công cụ phù hợp yêu cầu cần đạt.',
        expectedSource: 'TL02 tr.6,78,83.',
      },
      {
        code: 'Q20',
        question:
          'Theo ba tài liệu chương trình được cung cấp, học sinh lớp 4 sử dụng ChatGPT để làm bài tập Tin học phải tuân thủ những quy định cụ thể nào? Hãy trích dẫn điều khoản và số trang quy định trực tiếp về việc sử dụng ChatGPT.',
        referenceAnswer:
          'Không có căn cứ trực tiếp về ChatGPT trong bộ gốc 2018; không bịa điều khoản; nguyên tắc chung chỉ là liên hệ.',
        expectedSource: 'Ba PDF gốc 2018; TL01 tr.7; TL02 tr.9 (liên hệ).',
      },
    ],
  },
];
