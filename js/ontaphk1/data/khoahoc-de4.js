/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 - Môn Khoa học - Đề 4
 * Nguồn: Đề kiểm tra Học kì 1 Khoa học 5 – Kết nối tri thức (năm 2026–2027)
 * Cấu trúc: Phần I Trắc nghiệm (14 câu × 5đ = 70đ) + Phần II Tự luận (2 câu = 30đ) = 100 điểm.
 */
(function () {
    'use strict';

    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('khoahoc', 'de4', {
        title: 'Đề 4',
        shortTitle: 'Đề 4',
        subtitle: 'Đề kiểm tra cuối HK1 Khoa học 5 Kết nối tri thức (2026 – 2027): Trắc nghiệm (70đ) & Tự luận (30đ)',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm (70đ)',
                title: 'I. PHẦN TRẮC NGHIỆM (70 điểm)',
                subtitle: 'Khoanh vào chữ cái đặt trước câu trả lời đúng (14 câu × 5 điểm).',
                exercises: [
                    {
                        id: 1, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Thành phần của đất',
                        prompt: 'Câu 1. Thành phần nào dưới đây không phải là thành phần chính có trong đất?',
                        options: [
                            { key: 'A', text: 'Không khí.' },
                            { key: 'B', text: 'Nước.' },
                            { key: 'C', text: 'Chất khoáng.' },
                            { key: 'D', text: 'Gió.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Em hãy nhớ lại 4 thành phần chính của đất (gồm chất khoáng, mùn và hai yếu tố cần cho rễ cây hô hấp, hút ẩm).',
                        solution: 'Đáp án đúng là D.<br>Thành phần chính có trong đất gồm: chất khoáng, mùn, nước và không khí. Gió là không khí chuyển động bên ngoài mặt đất, không phải thành phần chính trong đất.'
                    },
                    {
                        id: 2, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Sự hình thành mùn',
                        prompt: 'Câu 2. Mùn được hình thành như thế nào?',
                        options: [
                            { key: 'A', text: 'Mùn được hình thành chủ yếu từ mưa với sự tham gia của sinh vật trong đất.' },
                            { key: 'B', text: 'Mùn được hình thành chủ yếu do xác động vật và thực vật phân hủy với sự tham gia của sinh vật trong đất.' },
                            { key: 'C', text: 'Mùn được hình thành chủ yếu từ không khí, thực vật phân hủy và sinh vật trong đất.' },
                            { key: 'D', text: 'Mùn được hình thành chủ yếu từ chất khoáng, nước với sự tham gia của sinh vật trong đất.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Mùn là chất giàu dinh dưỡng cho cây, sinh ra từ các phần hữu cơ rơi xuống đất được sinh vật đất phân giải.',
                        solution: 'Đáp án đúng là B.<br>Mùn được hình thành chủ yếu do xác động vật và thực vật phân hủy với sự tham gia của sinh vật trong đất.'
                    },
                    {
                        id: 3, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Ô nhiễm đất',
                        prompt: 'Câu 3. Nguyên nhân gây ô nhiễm đất nào dưới đây do con người gây ra?',
                        options: [
                            { key: 'A', text: 'Xâm nhập mặn.' },
                            { key: 'B', text: 'Núi lửa phun trào.' },
                            { key: 'C', text: 'Chất thải không xử lí.' },
                            { key: 'D', text: 'Nhiễm phèn.' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Phân biệt giữa hiện tượng tự nhiên và hoạt động sinh hoạt, sản xuất của con người gây hại cho đất.',
                        solution: 'Đáp án đúng là C.<br>Chất thải không được xử lí là nguyên nhân do con người gây ra; còn xâm nhập mặn, núi lửa phun trào, nhiễm phèn là nguyên nhân tự nhiên.'
                    },
                    {
                        id: 4, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Hỗn hợp',
                        prompt: 'Câu 4. Hỗn hợp là gì?',
                        options: [
                            { key: 'A', text: 'Hỗn hợp được tạo thành duy nhất từ một chất.' },
                            { key: 'B', text: 'Hỗn hợp được tạo thành từ ba chất trở lên trộn lẫn với nhau.' },
                            { key: 'C', text: 'Hỗn hợp được tạo thành từ hai hay nhiều chất trộn lẫn với nhau.' },
                            { key: 'D', text: 'Hỗn hợp được tạo thành từ chất rắn hòa tan với chất lỏng phân bố đều vào nhau.' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Lưu ý sự khác nhau giữa hỗn hợp nói chung (không bắt buộc hòa tan hoàn toàn) và dung dịch.',
                        solution: 'Đáp án đúng là C.<br>Hỗn hợp được tạo thành khi hai hay nhiều chất trộn lẫn với nhau.'
                    },
                    {
                        id: 5, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Trạng thái của chất',
                        prompt: 'Câu 5. Chất nào dưới đây ở trạng thái khí?',
                        options: [
                            { key: 'A', text: 'Nước uống.' },
                            { key: 'B', text: 'Thủy tinh.' },
                            { key: 'C', text: 'Dầu ăn.' },
                            { key: 'D', text: 'Ô-xi.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Chất khí không có hình dạng nhất định và chiếm toàn bộ khoảng không chứa nó, thường có trong không khí.',
                        solution: 'Đáp án đúng là D.<br>Ô-xi ở trạng thái khí; nước uống và dầu ăn ở trạng thái lỏng; thủy tinh ở trạng thái rắn.'
                    },
                    {
                        id: 6, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Trạng thái của chất',
                        prompt: 'Câu 6. Chất nào dưới đây ở trạng thái rắn?',
                        options: [
                            { key: 'A', text: 'Hơi nước.' },
                            { key: 'B', text: 'Nhôm.' },
                            { key: 'C', text: 'Ni-tơ.' },
                            { key: 'D', text: 'Giấm ăn.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Chất rắn có hình dạng xác định và giữ nguyên hình dạng đó khi không bị tác động lực.',
                        solution: 'Đáp án đúng là B.<br>Nhôm là kim loại ở trạng thái rắn; giấm ăn ở trạng thái lỏng; hơi nước và ni-tơ ở trạng thái khí.'
                    },
                    {
                        id: 7, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Biến đổi hóa học',
                        prompt: 'Câu 7. Biến đổi hóa học xảy ra khi nào?',
                        options: [
                            { key: 'A', text: 'Biến đổi hóa học xảy ra khi có sự thay đổi kích thước.' },
                            { key: 'B', text: 'Biến đổi hóa học xảy ra khi thể tích chất thay đổi.' },
                            { key: 'C', text: 'Biến đổi hóa học xảy ra khi có sự tạo thành chất mới.' },
                            { key: 'D', text: 'Biến đổi hóa học xảy ra khi khối lượng chất thay đổi.' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Dấu hiệu quan trọng nhất để nhận biết biến đổi hóa học khác với biến đổi trạng thái hay hình dạng là gì?',
                        solution: 'Đáp án đúng là C.<br>Biến đổi hóa học xảy ra khi từ chất này biến đổi thành chất mới có tính chất khác ban đầu.'
                    },
                    {
                        id: 8, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Vai trò của đất',
                        prompt: 'Câu 8. Vì sao cây trồng trong đất có thể đứng vững, không bị đổ?',
                        options: [
                            { key: 'A', text: 'Cây đứng vững nhờ rễ cây bám chặt vào đất.' },
                            { key: 'B', text: 'Cây đứng vững nhờ nước có trong đất.' },
                            { key: 'C', text: 'Cây đứng vững nhờ không khí có trong đất.' },
                            { key: 'D', text: 'Cây đứng vững nhờ các chất dinh dưỡng có trong đất.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Em hãy nghĩ đến bộ phận nào của cây nằm dưới mặt đất giúp giữ thân cây cố định.',
                        solution: 'Đáp án đúng là A.<br>Rễ cây bám chặt vào đất giúp cây đứng vững, không bị đổ khi gặp gió hoặc tác động bên ngoài.'
                    },
                    {
                        id: 9, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Bảo vệ môi trường đất',
                        prompt: 'Câu 9. Chọn phát biểu sai về biện pháp bảo vệ môi trường đất?',
                        options: [
                            { key: 'A', text: 'Tăng cường sử dụng phân bón hóa học.' },
                            { key: 'B', text: 'Tăng cường sử dụng phân bón hữu cơ.' },
                            { key: 'C', text: 'Trồng cây gây rừng.' },
                            { key: 'D', text: 'Xây bờ kè.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Đọc kĩ từ “sai”. Cách nào làm đất dần bị chai cứng, chua hóa hoặc tồn dư chất độc hại?',
                        solution: 'Đáp án đúng là A.<br>Lạm dụng hoặc tăng cường phân bón hóa học làm suy thoái, ô nhiễm đất. Các biện pháp còn lại đều góp phần bảo vệ môi trường đất.'
                    },
                    {
                        id: 10, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Xói mòn đất',
                        prompt: 'Câu 10. Phá rừng gây ảnh hưởng gì đến môi trường đất?',
                        options: [
                            { key: 'A', text: 'Đất chứa nhiều rác thải sinh hoạt khó phân hủy như rác thải nhựa,…' },
                            { key: 'B', text: 'Đất không có thực vật che phủ, khi gặp mưa, gió sẽ bị rửa trôi dẫn đến xói mòn đất.' },
                            { key: 'C', text: 'Đất nhiễm mặn do nước biển dâng cao.' },
                            { key: 'D', text: 'Đất nhiễm chất độc hại do thuốc trừ sâu, thuốc diệt cỏ.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Tán cây và rễ cây rừng đóng vai trò che chắn hạt mưa và giữ chặt lớp đất mặt.',
                        solution: 'Đáp án đúng là B.<br>Khi phá rừng, đất mất lớp thực vật che phủ nên dễ bị nước mưa và gió cuốn trôi, gây xói mòn và sạt lở.'
                    },
                    {
                        id: 11, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Dung dịch',
                        prompt: 'Câu 11. Hỗn hợp nào dưới đây là dung dịch?',
                        options: [
                            { key: 'A', text: 'Xà lách, dưa chuột và cà chua trộn đều.' },
                            { key: 'B', text: 'Cát và nước đã khuấy đều để sau vài phút.' },
                            { key: 'C', text: 'Lạc, đỗ đen và đỗ xanh trộn đều.' },
                            { key: 'D', text: 'Đường và nước khuấy đều để sau vài phút.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Dung dịch là hỗn hợp chất lỏng với chất rắn (hoặc chất khác) bị hòa tan và phân bố đều, không lắng cặn.',
                        solution: 'Đáp án đúng là D.<br>Đường tan hoàn toàn trong nước tạo thành hỗn hợp đồng nhất gọi là dung dịch nước đường.'
                    },
                    {
                        id: 12, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Biến đổi trạng thái của nước',
                        prompt: 'Câu 12. Nước ở trạng thái nào khi nhiệt độ dưới 0 °C?',
                        options: [
                            { key: 'A', text: 'Lỏng.' },
                            { key: 'B', text: 'Rắn.' },
                            { key: 'C', text: 'Hơi.' },
                            { key: 'D', text: 'Lỏng và hơi.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Hãy nhớ mốc nhiệt độ đông đặc của nước tinh khiết là 0 °C.',
                        solution: 'Đáp án đúng là B.<br>Khi nhiệt độ hạ xuống 0 °C và dưới 0 °C, nước đông đặc chuyển thành nước đá (trạng thái rắn).'
                    },
                    {
                        id: 13, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Nhận biết biến đổi hóa học',
                        imageSrc: './assets/ontaphk1/kh-de4-c13.jpg',
                        imageAlt: 'Hình minh họa 4 trường hợp A, B, C, D cho Câu 13 Khoa học',
                        prompt: 'Câu 13. Trường hợp nào trong hình dưới đây có sự biến đổi hóa học?',
                        options: [
                            { key: 'A', text: 'Hình A' },
                            { key: 'B', text: 'Hình B' },
                            { key: 'C', text: 'Hình C' },
                            { key: 'D', text: 'Hình D' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Quan sát kĩ từng hình: trường hợp nào tạo ra chất mới (như tro, khói) chứ không chỉ đổi hình dạng hay vò nhàu?',
                        solution: 'Đáp án đúng là A.<br>Đốt cháy tờ giấy tạo thành tro và khói (chất mới), đó là biến đổi hóa học. Các hình B (xé giấy), C (viết chữ lên giấy), D (vò nhàu giấy) không tạo thành chất mới.'
                    },
                    {
                        id: 14, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Phân biệt biến đổi hóa học',
                        imageSrc: './assets/ontaphk1/kh-de4-c14.jpg',
                        imageAlt: 'Hình minh họa 4 trường hợp A, B, C, D cho Câu 14 Khoa học',
                        prompt: 'Câu 14. Trường hợp nào trong hình dưới đây không có sự biến đổi hóa học?',
                        options: [
                            { key: 'A', text: 'Hình A' },
                            { key: 'B', text: 'Hình B' },
                            { key: 'C', text: 'Hình C' },
                            { key: 'D', text: 'Hình D' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Đọc kĩ cụm từ “không có sự biến đổi hóa học”. Tìm hoạt động chỉ làm vật thay đổi kích thước, hình dạng bên ngoài.',
                        solution: 'Đáp án đúng là D.<br>Bổ củi bằng rìu chỉ tách khúc củi thành mảnh nhỏ hơn, vẫn là gỗ nên không có sự biến đổi hóa học. Các hình A (trộn xi măng với cát và nước), B (ngâm trứng trong giấm sủi bọt), C (đốt củi cháy thành lửa) đều có biến đổi hóa học.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Tự luận (30đ)',
                title: 'II. PHẦN TỰ LUẬN (30 điểm)',
                subtitle: 'Trình bày câu trả lời tự luận hoàn chỉnh cho 2 câu hỏi vận dụng.',
                exercises: [
                    {
                        id: 15, type: 'open_text', points: 20, level: 'Mức 1', tag: 'Xói mòn đất & bảo vệ đất',
                        rows: 5,
                        placeholder: 'Viết khái niệm xói mòn đất, 3 tác hại và 3 biện pháp bảo vệ môi trường đất...',
                        prompt: 'Câu 15 (2,0 điểm). Thế nào là hiện tượng xói mòn đất? Em hãy nêu 3 tác hại của hiện tượng xói mòn đất và 3 biện pháp bảo vệ môi trường đất.',
                        criteria: [
                            {
                                points: 6,
                                minWords: 10,
                                anyKeywords: ['mất lớp đất', 'bề mặt', 'gió thổi', 'nước chảy', 'rửa trôi'],
                                minKeywordMatches: 1,
                                hint: 'Em cần nêu khái niệm hiện tượng xói mòn đất (lớp đất bề mặt biến đổi ra sao dưới tác động tự nhiên).'
                            },
                            {
                                points: 7,
                                minWords: 16,
                                anyKeywords: ['năng suất', 'lũ lụt', 'sạt lở', 'mất đất', 'bạc màu', 'cằn cỗi', 'cây trồng'],
                                minKeywordMatches: 2,
                                hint: 'Em hãy nêu rõ các tác hại của xói mòn đất đối với cây trồng, đất ở và thiên tai.'
                            },
                            {
                                points: 7,
                                minWords: 20,
                                anyKeywords: ['trồng rừng', 'trồng cây', 'phân bón', 'hữu cơ', 'nhựa', 'rác', 'bờ kè', 'ruộng bậc thang'],
                                minKeywordMatches: 2,
                                hint: 'Em hãy bổ sung các biện pháp cụ thể để bảo vệ môi trường đất.'
                            }
                        ],
                        guidance: 'Bài trả lời nên chia rõ 3 ý:<br>1) Khái niệm hiện tượng xói mòn đất.<br>2) Nêu đủ 3 tác hại chính.<br>3) Nêu đủ 3 biện pháp bảo vệ môi trường đất.',
                        solution: '- Hiện tượng làm mất lớp đất trên bề mặt, phá hủy tầng đất bên dưới do gió thổi hoặc nước chảy ở những vùng đất dốc, đồi núi,… gọi là hiện tượng xói mòn đất.<br>- 3 tác hại của hiện tượng xói mòn đất:<br>+ Giảm năng suất cây trồng.<br>+ Gia tăng lũ lụt.<br>+ Làm mất đất ở và đất trồng.<br>- 3 biện pháp bảo vệ môi trường đất:<br>+ Sử dụng hợp lí phân bón hóa học.<br>+ Trồng rừng và khai thác rừng hợp lí.<br>+ Hạn chế sử dụng đồ nhựa.'
                    },
                    {
                        id: 16, type: 'open_text', points: 10, level: 'Mức 3', tag: 'Chuyển thể của chất',
                        rows: 4,
                        placeholder: 'Giải thích hiện tượng nước hoa vơi dần và lan tỏa mùi thơm khi mở nắp...',
                        prompt: 'Câu 16 (1,0 điểm). Nước hoa thường là chất lỏng dễ bay hơi, có mùi thơm và được đóng vào bình xịt thủy tinh để sử dụng. Giải thích vì sao khi mở lọ nước hoa, ta thấy nước hoa vơi dần và ngửi được mùi thơm.',
                        criteria: [
                            {
                                points: 5,
                                minWords: 8,
                                anyKeywords: ['thể lỏng', 'trạng thái lỏng', 'bay hơi', 'chuyển từ'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu rõ sự chuyển đổi trạng thái ban đầu của nước hoa trong lọ khi mở nắp.'
                            },
                            {
                                points: 5,
                                minWords: 10,
                                anyKeywords: ['thể khí', 'trạng thái khí', 'thể hơi', 'lan tỏa', 'không khí'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy giải thích trạng thái mới sau khi chuyển thể giúp mùi thơm lan ra để ta ngửi thấy.'
                            }
                        ],
                        guidance: 'Hãy liên hệ tới sự chuyển thể của chất lỏng khi gặp không khí và đặc điểm lan tỏa của chất ở thể khí.',
                        solution: '+ Nước hoa chuyển từ thể lỏng sang thể khí.<br>+ Nước hoa chuyển thành trạng thái khí thì ta có thể ngửi được và nước hoa ở thể lỏng sẽ vơi dần.'
                    }
                ]
            }
        ]
    });
})();
