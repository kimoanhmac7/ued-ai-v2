export interface AiPromptLogEntry {
  id: string;
  title: string;
  content: string;
}

export interface AiPromptLogGroup {
  id: 'build' | 'improve';
  title: string;
  items: AiPromptLogEntry[];
}

export const AI_USAGE_LOG_META = {
  title: 'NHẬT KÝ SỬ DỤNG AI',
  tool: 'Google AI Studio',
  description:
    'Tổng hợp các prompt tiêu biểu trong quá trình xây dựng và cải tiến sản phẩm UED AI.',
  noteLead:
    '“Nội dung được chọn lọc và tóm lược từ các prompt thực tế trong quá trình phát triển sản phẩm.”',
  noteBody:
    'Các prompt phản ánh những giai đoạn phát triển khác nhau. Một số chức năng đã được điều chỉnh hoặc tổ chức lại trong phiên bản cuối cùng.',
} as const;

export const AI_USAGE_LOG_GROUPS: AiPromptLogGroup[] = [
  {
    id: 'build',
    title: 'Prompt xây dựng',
    items: [
      {
        id: 'build-homepage-brand',
        title: 'Thiết kế trang chủ và bộ nhận diện UED AI',
        content: `Hãy thiết kế và lập trình website UED AI – Trợ lý truy vấn và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.

Thiết kế theo phong cách Premium University Website kết hợp Academic Editorial Design. Sử dụng logo gốc và ảnh chụp thật của Trường Đại học Sư phạm – Đại học Đà Nẵng.

Sử dụng bảng màu xanh UED #164B82, xanh navy #102B46, vàng đồng #D9A62E và trắng.

Banner chính có bố cục 30% nội dung chữ phía trên và 70% hình ảnh phía dưới. Không chuyển thành bố cục hai cột, không thay thế hoặc làm biến dạng ảnh trường.

Xây dựng thanh điều hướng, dải thống kê, giới thiệu dự án, khám phá chương trình, quy trình nghiên cứu, hệ sinh thái chức năng và chân trang.

Bảo đảm khả năng mở rộng, hiển thị trên nhiều thiết bị và xuất HTML. Không tạo chatbot giả, dữ liệu chương trình hoặc kết quả nghiên cứu giả.`,
      },
      {
        id: 'build-digital-library',
        title: 'Xây dựng kho tài liệu số',
        content: `Hoàn thiện phân hệ Kho tài liệu số bằng ba tài liệu PDF chính thức:

- TL01 – Chương trình giáo dục phổ thông – Chương trình tổng thể.
- TL02 – Chương trình giáo dục phổ thông môn Tin học.
- TL03 – Chương trình giáo dục phổ thông môn Công nghệ.

Chuẩn hóa mã tài liệu, cơ quan ban hành, văn bản, ngày ban hành, phiên bản, số trang và phạm vi nghiên cứu.

Tích hợp chức năng tìm kiếm, đọc PDF trực tiếp, tải tài liệu gốc, xem thông tin chi tiết và sao chép trích dẫn.

Xây dựng danh mục truy cập nhanh đến các nội dung và trang PDF tương ứng.

Sử dụng tài liệu thật, không tạo đường dẫn giả, không thay đổi nội dung gốc. Chuẩn bị cấu trúc dữ liệu dùng chung cho trợ lý AI và các chức năng nghiên cứu.`,
      },
      {
        id: 'build-notebooklm',
        title: 'Tích hợp các phiên bản NotebookLM',
        content: `Kết nối ba phiên bản NotebookLM thực tế:

- V1 – Phiên bản cơ sở.
- V2 – Cải tiến câu lệnh hệ thống.
- V3 – Tối ưu cấu trúc kho dữ liệu.

Mỗi phiên bản có nút truy cập riêng, mở đúng đường dẫn NotebookLM được cung cấp.

Làm nổi bật V3 với nhãn “Phiên bản nghiên cứu mới nhất”. Không sử dụng nhãn “Phiên bản tốt nhất” vì chưa kiểm thử toàn bộ 20 câu hỏi ở V3.

Hướng dẫn người dùng đăng nhập Google và bảo đảm quyền truy cập. Không tạo chatbot mô phỏng hoặc câu trả lời giả.`,
      },
      {
        id: 'build-gemini-rag',
        title: 'Xây dựng trợ lý AI tích hợp Gemini và RAG',
        content: `Xây dựng trợ lý AI hoạt động trực tiếp bên trong website UED AI thay vì chỉ chuyển hướng sang NotebookLM.

Tích hợp Gemini API thông qua server-side runtime của Google AI Studio.

Xây dựng cơ chế truy xuất tài liệu RAG dựa trên ba tài liệu chương trình chính thức. Tổ chức dữ liệu theo phương pháp V3, phân chia theo môn học, khối lớp, mục nội dung và bảng chỉ mục nguồn.

Lưu mã tài liệu, số trang PDF gốc, tên mục và nội dung tương ứng để phục vụ kiểm chứng.

Thiết kế giao diện chat có lịch sử trò chuyện, danh mục tài liệu, bộ lọc môn học, khối lớp và các câu hỏi gợi ý thuộc nhóm truy xuất, so sánh, tổng hợp và phân tích.

Không sử dụng dữ liệu giả hoặc Google Search để bổ sung kiến thức ngoài kho tài liệu nghiên cứu.`,
      },
      {
        id: 'build-query-history',
        title: 'Xây dựng nhật ký truy vấn và quản lý hội thoại',
        content: `Bổ sung chức năng quản lý lịch sử truy vấn tương tự ChatGPT.

Tự động lưu câu hỏi, câu trả lời, nguồn trích dẫn và thời gian truy vấn. Hỗ trợ tạo tiêu đề, tìm kiếm, đổi tên, xóa và khôi phục cuộc trò chuyện.

Sử dụng localStorage hoặc IndexedDB để lưu lịch sử trên trình duyệt.

Bổ sung nút “Truy vấn mới” nhưng không làm mất dữ liệu cũ.

Chỉ hiển thị cuộc trò chuyện đang được chọn, cố định ô nhập câu hỏi, thu gọn nguồn đối chiếu và tối ưu không gian hiển thị.

Giữ nguyên Gemini API, backend, RAG và chức năng kiểm chứng nguồn PDF.`,
      },
      {
        id: 'build-curriculum-map',
        title: 'Xây dựng bản đồ tiến trình phát triển chương trình',
        content: `Xây dựng bản đồ trực quan thể hiện cấu trúc, nội dung và tiến trình phát triển chương trình Tin học và Công nghệ từ lớp 3 đến lớp 5.

Cho phép lựa chọn môn học, khối lớp, mở rộng chủ đề và xem yêu cầu cần đạt tương ứng.

Hiển thị mã tài liệu, số trang và liên kết mở PDF để đối chiếu. Chỉ thể hiện mối liên hệ giữa các khối lớp khi có căn cứ.

Phân biệt nội dung chính thức với nhận định phân tích. Không sử dụng nội dung sách giáo khoa thay cho chương trình chính thức, không đưa nội dung lớp 6 vào phạm vi nghiên cứu.

Sử dụng dữ liệu có cấu trúc, không gọi Gemini API cho mỗi thao tác xem bản đồ.`,
      },
      {
        id: 'build-outcomes-lookup',
        title: 'Xây dựng chức năng tra cứu yêu cầu cần đạt',
        content: `Xây dựng chức năng tìm kiếm yêu cầu cần đạt theo từ khóa, môn học, khối lớp và chủ đề.

Hỗ trợ tìm kiếm tiếng Việt có dấu và không dấu, kết hợp bộ lọc, hiển thị số lượng kết quả và làm nổi bật từ khóa.

Cho phép sao chép nội dung, mở trang PDF gốc và xuất các kết quả được lựa chọn.

Tái sử dụng dữ liệu chương trình đã chuẩn hóa từ TL02 và TL03. Giữ nguyên văn nội dung yêu cầu cần đạt và thông tin nguồn.

Không tạo dữ liệu minh họa giả hoặc sử dụng AI để thay thế nội dung chương trình chính thức.`,
      },
      {
        id: 'build-emotion-companion',
        title: 'Xây dựng và tích hợp nhân vật AI CẢM XÚC',
        content: `Tích hợp nhân vật robot AI CẢM XÚC vào phần mở đầu của trợ lý AI với thông điệp “Lắng nghe cảm xúc – Đồng hành tri thức”.

Thiết kế robot thân thiện, có khả năng chào hỏi, vẫy tay và tương tác với người dùng.

Cho phép lựa chọn sáu trạng thái cảm xúc, thay đổi màu sắc giao diện và hiển thị lời động viên phù hợp.

Sau khi người dùng tiếp tục, chuyển vào giao diện trợ lý nghiên cứu. Robot thu nhỏ và thể hiện trạng thái tương ứng với quá trình truy xuất, tìm kiếm và hoàn thành câu trả lời.

Hỗ trợ giọng nói tiếng Việt và khả năng bỏ qua phần mở đầu.

Không để trạng thái cảm xúc ảnh hưởng đến nội dung học thuật, cơ chế RAG hoặc chất lượng câu trả lời.`,
      },
    ],
  },
  {
    id: 'improve',
    title: 'Prompt cải tiến',
    items: [
      {
        id: 'improve-gemini-rag',
        title: 'Khắc phục lỗi Gemini API và cải tiến cơ chế RAG',
        content: `Kiểm tra và khắc phục lỗi không thể kết nối dịch vụ Gemini AI.

Kiểm tra API key phía máy chủ, biến môi trường, SDK, model, endpoint, mã lỗi HTTP, quota, timeout và kích thước ngữ cảnh.

Cải tiến RAG bằng cách nhận diện môn học, khối lớp và chủ đề trước khi truy xuất.

Lọc tài liệu theo metadata, không lấy nội dung lớp 4 hoặc lớp 5 khi câu hỏi chỉ yêu cầu lớp 3.

Kiểm thử thực tế các câu hỏi:

- Năng lực tin học gồm những thành phần nào?
- Nêu yêu cầu cần đạt về đạo đức, pháp luật và văn hóa trong môi trường số của môn Tin học lớp 3.
- Môn Tin học và Công nghệ lớp 3 có bao nhiêu tiết mỗi năm?

Không tạo câu trả lời giả, không che giấu lỗi API và không đưa API key vào frontend.`,
      },
      {
        id: 'improve-answer-quality',
        title: 'Nâng cao chất lượng câu trả lời và kiểm chứng nguồn',
        content: `Tập trung nâng cao chất lượng trợ lý AI thay vì tăng số lượng phân hệ.

Tích hợp năm chế độ truy vấn: Tự động, Truy xuất, So sánh, Tổng hợp và Phân tích. Các chế độ phải thực sự ảnh hưởng đến quá trình xử lý câu hỏi.

Kiểm soát chính xác môn học, khối lớp và phạm vi nghiên cứu. Phân biệt nội dung chính thức, nhận định phân tích và ví dụ minh họa.

Chủ động phát hiện tiền đề sai, không tự tạo quy định, số liệu hoặc nguồn trích dẫn. Khi không đủ căn cứ, phải thông báo rõ giới hạn.

Liên kết các luận điểm với dữ liệu thực tế được truy xuất, hiển thị mã tài liệu, tên tài liệu và số trang PDF gốc.

Hỗ trợ trình bày câu trả lời khoa học, có tiêu đề, danh sách, bảng so sánh và kết luận khi phù hợp.

Kiểm thử các chế độ truy vấn, khả năng dẫn nguồn và xử lý câu hỏi có tiền đề sai.`,
      },
      {
        id: 'improve-emotion-ui',
        title: 'Nâng cấp giao diện AI CẢM XÚC',
        content: `Cải tiến giao diện AI CẢM XÚC để tăng chiều sâu thị giác và chất lượng trải nghiệm tương tác.

Nâng cấp hình thức robot, biểu cảm, cử chỉ, bóng đổ và hiệu ứng chuyển động nhẹ nhàng.

Thiết kế nền pastel nhiều lớp, khung hội thoại, sáu thẻ cảm xúc và giao diện chào mừng phù hợp với từng trạng thái.

Sử dụng hiệu ứng có tiết chế, tạo cảm giác thân thiện và hiện đại.

Giữ nguyên toàn bộ chức năng trợ lý AI, không làm ảnh hưởng đến khả năng truy xuất tài liệu và nội dung nghiên cứu.`,
      },
      {
        id: 'improve-chat-layout',
        title: 'Tối ưu kích thước và bố cục khung chat',
        content: `Giữ nguyên thiết kế trợ lý AI, chỉ điều chỉnh kích thước và bố cục.

Tăng chiều rộng và chiều cao khung chat, thu gọn bộ lọc, bố trí các chế độ truy vấn trên cùng một hàng khi phù hợp.

Căn giữa robot và nội dung chào mừng trong trạng thái chưa có hội thoại.

Cố định ô nhập câu hỏi ở phía dưới, chỉ cho phép cuộn vùng nội dung hội thoại. Ẩn footer trong giao diện trợ lý AI để tăng không gian sử dụng.

Bảo đảm bố cục cân đối ở mức zoom 100%. Không bổ sung chức năng mới hoặc thay đổi Gemini API, backend, RAG, dữ liệu và lịch sử truy vấn.`,
      },
    ],
  },
];
