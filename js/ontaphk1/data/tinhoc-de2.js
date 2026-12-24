/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 - Môn Tin học - Đề 2
 * Nguồn: Đề thi Cuối kì 1 Tin học lớp 5 năm 2026–2027 (Đề 2 - Kết nối tri thức)
 * Cấu trúc: Phần I Trắc nghiệm (8 câu × 5đ = 40đ) + Phần II Thực hành (Câu 9: 10đ, Câu 10: 50đ) = 100 điểm.
 */
(function () {
    'use strict';

    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('tinhoc', 'de2', {
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Đề kiểm tra cuối HK1 Tin học 5 Kết nối tri thức (2026 – 2027, Đề 2): Trắc nghiệm (40đ) & Thực hành (60đ)',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm (40đ)',
                title: 'I. TRẮC NGHIỆM (40 điểm)',
                subtitle: 'Khoanh tròn vào chữ cái đặt trước câu trả lời đúng nhất (8 câu × 5 điểm).',
                exercises: [
                    {
                        id: 1, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Khả năng của máy tính',
                        prompt: 'Câu 1. Máy tính có những khả năng ưu việt nào dưới đây giúp con người trong học tập và giải trí?',
                        options: [
                            { key: 'A', text: 'Thu thập, lưu trữ, xử lý và truyền gửi thông tin nhanh chóng, chính xác.' },
                            { key: 'B', text: 'Thay thế hoàn toàn con người trong mọi công việc sáng tạo.' },
                            { key: 'C', text: 'Tự suy nghĩ và cảm nhận cảm xúc giống như con người.' },
                            { key: 'D', text: 'Chỉ dùng để nghe nhạc và chơi game giải trí.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Hãy loại trừ các đáp án phóng đại (máy tính không có cảm xúc như người và không thay thế hoàn toàn sự sáng tạo).',
                        solution: 'Đáp án đúng là A.<br>Máy tính giúp thu thập, lưu trữ, xử lý và truyền gửi thông tin nhanh chóng, chính xác.'
                    },
                    {
                        id: 2, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Trang chủ website',
                        prompt: 'Câu 2. Khi em mở một website trên Internet, trang web đầu tiên xuất hiện được gọi là:',
                        options: [
                            { key: 'A', text: 'Trang siêu liên kết.' },
                            { key: 'B', text: 'Trang chủ (Homepage).' },
                            { key: 'C', text: 'Trang thông tin tìm kiếm.' },
                            { key: 'D', text: 'Trang văn bản định dạng.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Nhớ lại tên tiếng Việt và tiếng Anh của trang xuất hiện đầu tiên khi mở một website.',
                        solution: 'Đáp án đúng là B.<br>Trang đầu tiên của một website gọi là Trang chủ (Homepage).'
                    },
                    {
                        id: 3, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Phân công làm việc nhóm',
                        prompt: 'Câu 3. Việc thảo luận và phân công công việc nhóm khi làm bài tập Tin học nên dựa trên nguyên tắc nào?',
                        options: [
                            { key: 'A', text: 'Phân công ngẫu nhiên không cần quan tâm đến khả năng từng bạn.' },
                            { key: 'B', text: 'Phân công dựa theo sở trường, điểm mạnh của từng thành viên.' },
                            { key: 'C', text: 'Giao toàn bộ công việc cho nhóm trưởng tự làm.' },
                            { key: 'D', text: 'Để các bạn tự do làm mà không cần phân công.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Cách phân công nào giúp tất cả thành viên đều đóng góp tốt nhất cho sản phẩm chung?',
                        solution: 'Đáp án đúng là B.<br>Phân công dựa theo sở trường, điểm mạnh của từng thành viên giúp nâng cao hiệu quả làm việc nhóm.'
                    },
                    {
                        id: 4, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Lợi ích cây thư mục',
                        prompt: 'Câu 4. Lợi ích quan trọng nhất của việc tổ chức lưu trữ thông tin dưới dạng cây thư mục hợp lý là gì?',
                        options: [
                            { key: 'A', text: 'Giúp máy tính chạy nhanh hơn gấp đôi.' },
                            { key: 'B', text: 'Giúp tìm kiếm, quản lý tệp và thư mục nhanh chóng, ngăn nắp.' },
                            { key: 'C', text: 'Tự động xóa các tệp văn bản không sử dụng.' },
                            { key: 'D', text: 'Tăng dung lượng lưu trữ của ổ đĩa cứng.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Cây thư mục không làm tăng dung lượng ổ cứng hay tốc độ phần cứng, nó giúp em sắp xếp dữ liệu khoa học hơn.',
                        solution: 'Đáp án đúng là B.<br>Cây thư mục hợp lý giúp tìm kiếm và quản lý tệp, thư mục nhanh chóng, ngăn nắp.'
                    },
                    {
                        id: 5, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Bản quyền thông tin',
                        prompt: 'Câu 5. Khi sử dụng lại thông tin, hình ảnh hoặc bài viết từ Internet vào sản phẩm học tập của mình, em cần tuân thủ quy định nào?',
                        options: [
                            { key: 'A', text: 'Tự nhận đó là sản phẩm do chính mình tạo ra hoàn toàn.' },
                            { key: 'B', text: 'Tôn trọng bản quyền và ghi rõ nguồn trích dẫn tác giả/trang web.' },
                            { key: 'C', text: 'Không cần xin phép hay ghi nguồn vì thông tin trên mạng là miễn phí.' },
                            { key: 'D', text: 'Chỉnh sửa tên tác giả thành tên của mình.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Hãy nhớ quy tắc đạo đức và pháp luật khi sử dụng lại nội dung do người khác tạo ra trên Internet.',
                        solution: 'Đáp án đúng là B.<br>Em cần tôn trọng bản quyền và ghi rõ nguồn trích dẫn tác giả/trang web.'
                    },
                    {
                        id: 6, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Nhóm lệnh Font',
                        prompt: 'Câu 6. Trong phần mềm soạn thảo văn bản (Word), nhóm lệnh Font trên dải lệnh Home cho phép em thực hiện công việc gì?',
                        options: [
                            { key: 'A', text: 'Căn lề trái, căn giữa, căn lề phải cho đoạn văn bản.' },
                            { key: 'B', text: 'Thay đổi phông chữ, cỡ chữ, kiểu chữ (bold, italic) và màu chữ.' },
                            { key: 'C', text: 'Chèn hình ảnh và bảng biểu vào văn bản.' },
                            { key: 'D', text: 'Lưu tệp văn bản vào ổ đĩa máy tính.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Phân biệt công dụng của nhóm Font (định dạng kí tự) với nhóm Paragraph (định dạng đoạn văn).',
                        solution: 'Đáp án đúng là B.<br>Nhóm lệnh Font dùng để thay đổi phông chữ, cỡ chữ, kiểu chữ (đậm, nghiêng, gạch chân) và màu chữ.'
                    },
                    {
                        id: 7, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Phím tắt di chuyển',
                        prompt: 'Câu 7. Để di chuyển một đoạn văn bản từ vị trí này sang vị trí khác trong phần mềm Word, em sử dụng kết hợp các tổ hợp phím tắt nào?',
                        options: [
                            { key: 'A', text: 'Ctrl + C (Sao chép) và Ctrl + V (Dán).' },
                            { key: 'B', text: 'Ctrl + X (Cắt) và Ctrl + V (Dán).' },
                            { key: 'C', text: 'Ctrl + Z (Hoàn tất) và Ctrl + S (Lưu).' },
                            { key: 'D', text: 'Ctrl + A (Chọn tất cả) và Delete (Xóa).' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Chú ý động từ “di chuyển” — tức là lấy đoạn văn ra khỏi vị trí cũ rồi đặt sang vị trí mới.',
                        solution: 'Đáp án đúng là B.<br>Ctrl + X (Cắt) và Ctrl + V (Dán) giúp di chuyển đoạn văn bản từ vị trí này sang vị trí khác.'
                    },
                    {
                        id: 8, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Công cụ Shapes',
                        prompt: 'Câu 8. Trong phần mềm đồ họa (Paint/Shapes), công cụ Shapes được dùng để làm gì?',
                        options: [
                            { key: 'A', text: 'Tẩy xóa các nét vẽ bị sai.' },
                            { key: 'B', text: 'Vẽ các hình mẫu cơ bản như hình chữ nhật, hình tròn, đường thẳng, hình sao.' },
                            { key: 'C', text: 'Phóng to hình ảnh để quan sát chi tiết.' },
                            { key: 'D', text: 'Sao chép màu từ hình này sang hình khác.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Nhớ lại biểu tượng nhóm các hình khối sẵn có trong phần mềm đồ họa.',
                        solution: 'Đáp án đúng là B.<br>Công cụ Shapes dùng để vẽ các hình mẫu cơ bản như hình chữ nhật, hình tròn, đường thẳng, hình sao.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Thực hành (60đ)',
                title: 'II. THỰC HÀNH (60 điểm)',
                subtitle: 'Thực hiện quy trình tạo cây thư mục và soạn thảo, định dạng, lưu tệp Word đúng yêu cầu.',
                exercises: [
                    {
                        id: 9, type: 'fill_blanks', layoutMode: 'list', points: 10, level: 'Mức 2', tag: 'Tạo cây thư mục',
                        passage: 'a) Mở ổ đĩa D:, tạo thư mục gốc có tên: HOC TAP LOP 5.\nb) Trong thư mục HOC TAP LOP 5, tạo thư mục con mang tên em và lớp (Ví dụ: Nguyen Van A Lop 5A).\nc) Trong thư mục tên em, tiếp tục tạo 2 thư mục con có tên là: Soan thao và Do hoa.',
                        prompt: 'Câu 9 (1,0 điểm): Em hãy đọc yêu cầu tạo cây thư mục trên và điền thông tin kiểm tra vào các ô trống bên dưới:',
                        items: [
                            { label: 'a) Tên thư mục gốc cần tạo trên ổ đĩa D: là:', blank: 0, fullWidth: true },
                            { label: 'c) Tên hai thư mục con cần tạo trong thư mục tên em (ngăn cách bởi dấu phẩy):', blank: 1, fullWidth: true }
                        ],
                        blanks: [
                            { placeholder: 'Nhập tên thư mục gốc...', answer: 'HOC TAP LOP 5', accepted: ['HOC TAP LOP 5', 'D:\\HOC TAP LOP 5', 'D:/HOC TAP LOP 5'] },
                            { placeholder: 'Nhập tên 2 thư mục con...', answer: 'Soan thao, Do hoa', accepted: ['Soan thao, Do hoa', 'Soan thao va Do hoa', 'Soan thao và Do hoa', 'Do hoa, Soan thao'] }
                        ],
                        displayAnswer: 'HOC TAP LOP 5 | Soan thao, Do hoa',
                        guidance: 'Đọc đúng yêu cầu ở ý a) và ý c) trong đoạn mô tả thao tác phía trên.',
                        solution: 'a) Thư mục gốc trên ổ đĩa D: là HOC TAP LOP 5.<br>c) Hai thư mục con cần tạo là Soan thao và Do hoa.'
                    },
                    {
                        id: 10, type: 'fill_blanks', layoutMode: 'list', points: 50, level: 'Mức 3', tag: 'Soạn thảo & định dạng Word',
                        passage: 'TÔN TRỌNG BẢN QUYỀN THÔNG TIN\nKhi sử dụng lại thông tin, bài viết hoặc hình ảnh từ Internet, chúng ta cần tuân thủ quy tắc tôn trọng bản quyền tác giả. Việc ghi rõ nguồn trích dẫn không chỉ thể hiện sự trung thực trong học tập mà còn tuân thủ đúng pháp luật về sở hữu trí tuệ.\nHãy luôn là người sử dụng thông tin thông minh và có trách nhiệm trên không gian mạng!\n\nQuy định trình bày:\n- Tiêu đề: Phông chữ Times New Roman, cỡ chữ 14, in đậm, căn giữa dòng, màu xanh đậm.\n- Nội dung: Phông chữ Times New Roman, cỡ chữ 12, căn đều hai bên (Justify), dòng đầu tiên lùi vào 0.5 inch.\n- Chèn 01 hình ảnh minh họa phù hợp vào dưới đoạn văn bản.\n- Lưu tệp văn bản với tên Ban_quyen_thong_tin.docx vào đúng thư mục Soan thao đã tạo ở Câu 9.',
                        prompt: 'Câu 10 (5,0 điểm): Hoàn thành kiểm tra 5 bước soạn thảo, định dạng, chèn ảnh và lưu tệp văn bản theo đúng yêu cầu trên:',
                        items: [
                            { label: '1) Gõ chính xác dòng tiêu đề chữ in hoa của văn bản:', blank: 0, fullWidth: true },
                            { label: '2a) Tên phông chữ quy định cho cả tiêu đề và nội dung:', blank: 1, fullWidth: true },
                            { label: '2b) Cỡ chữ của tiêu đề và cỡ chữ của nội dung (ngăn cách bởi dấu phẩy):', blank: 2, fullWidth: true },
                            { label: '3) Tên thẻ lệnh dùng để chèn 01 hình ảnh minh họa vào văn bản Word:', blank: 3, fullWidth: true },
                            { label: '4) Tên tệp văn bản cần lưu vào thư mục Soan thao:', blank: 4, fullWidth: true }
                        ],
                        blanks: [
                            { placeholder: 'Nhập dòng tiêu đề in hoa...', answer: 'TÔN TRỌNG BẢN QUYỀN THÔNG TIN', accepted: ['TÔN TRỌNG BẢN QUYỀN THÔNG TIN'] },
                            { placeholder: 'Nhập tên phông chữ...', answer: 'Times New Roman', accepted: ['Times New Roman'] },
                            { placeholder: 'VD: 16, 13', answer: '14, 12', accepted: ['14, 12', '14 và 12', '14 va 12', '14; 12'] },
                            { placeholder: 'Nhập tên thẻ lệnh...', answer: 'Insert', accepted: ['Insert', 'Thẻ Insert', 'Dải lệnh Insert', 'Pictures'] },
                            { placeholder: 'Nhập tên tệp .docx...', answer: 'Ban_quyen_thong_tin.docx', accepted: ['Ban_quyen_thong_tin.docx', 'Ban_quyen_thong_tin'] }
                        ],
                        displayAnswer: '1) TÔN TRỌNG BẢN QUYỀN THÔNG TIN | 2a) Times New Roman | 2b) 14, 12 | 3) Insert | 4) Ban_quyen_thong_tin.docx',
                        guidance: 'Đối chiếu thật kĩ mục “Quy định trình bày” phía trên để ghi đúng tên phông chữ, hai cỡ chữ, thẻ chèn ảnh và tên tệp.',
                        solution: '1) Tiêu đề: TÔN TRỌNG BẢN QUYỀN THÔNG TIN.<br>2a) Phông chữ: Times New Roman.<br>2b) Cỡ chữ: 14 (tiêu đề), 12 (nội dung).<br>3) Thẻ lệnh chèn ảnh: Insert.<br>4) Tên tệp: Ban_quyen_thong_tin.docx.'
                    }
                ]
            }
        ]
    });
})();
