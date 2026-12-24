/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 - Môn Công nghệ - Đề 4
 * Nguồn: Đề thi Cuối kì 1 Công nghệ lớp 5 năm 2026–2027 (Đề 1)
 * Cấu trúc: Phần A Trắc nghiệm (7 câu × 10đ = 70đ) + Phần B Tự luận (3 câu × 10đ = 30đ) = 100 điểm.
 */
(function () {
    'use strict';

    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('congnghe', 'de4', {
        title: 'Đề 4',
        shortTitle: 'Đề 4',
        subtitle: 'Đề kiểm tra cuối HK1 Công nghệ 5 Kết nối tri thức (2026 – 2027): Trắc nghiệm (70đ) & Tự luận (30đ)',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần A: Trắc nghiệm (70đ)',
                title: 'A. Phần trắc nghiệm (70 điểm)',
                subtitle: 'Chọn chữ cái đứng trước câu trả lời đúng nhất (7 câu × 10 điểm).',
                exercises: [
                    {
                        id: 1, type: 'mcq', points: 10, level: 'Mức 1', tag: 'Vai trò sản phẩm công nghệ',
                        prompt: 'Câu 1. Sản phẩm công nghệ có vai trò nào sau đây trong đời sống?',
                        options: [
                            { key: 'A', text: 'Chỉ dùng để trang trí.' },
                            { key: 'B', text: 'Giúp con người thực hiện một số công việc và đáp ứng nhu cầu trong cuộc sống.' },
                            { key: 'C', text: 'Làm cho con người không cần học tập.' },
                            { key: 'D', text: 'Chỉ có ích trong nhà máy.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Hãy loại trừ các đáp án mang tính hạn chế sai thực tế (như “chỉ dùng”, “chỉ có ích”).',
                        solution: 'Đáp án đúng là: B.<br>Sản phẩm công nghệ giúp con người thực hiện một số công việc và đáp ứng nhu cầu trong cuộc sống.'
                    },
                    {
                        id: 2, type: 'mcq', points: 10, level: 'Mức 1', tag: 'Nhà sáng chế',
                        prompt: 'Câu 2. Ai là người gắn với sáng chế ra điện thoại?',
                        options: [
                            { key: 'A', text: 'A-lếch-xan-đơ Gra-ham Beo.' },
                            { key: 'B', text: 'Lu-i Pa-xtơ.' },
                            { key: 'C', text: 'Tô-mát Ê-đi-xơn.' },
                            { key: 'D', text: 'Ma-ri Quy-ri.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Phân biệt giữa nhà sáng chế bóng đèn điện và nhà sáng chế điện thoại đã học trong bài Nhà sáng chế.',
                        solution: 'Đáp án đúng là: A.<br>A-lếch-xan-đơ Gra-ham Beo là nhà sáng chế gắn với việc sáng chế ra điện thoại.'
                    },
                    {
                        id: 3, type: 'mcq', points: 10, level: 'Mức 1', tag: 'Ý nghĩa sáng chế',
                        prompt: 'Câu 3. Nhờ có bóng đèn điện, con người có thể chiếu sáng vào buổi tối. Điều này cho thấy sáng chế có thể:',
                        options: [
                            { key: 'A', text: 'làm cho mọi công việc đều biến mất.' },
                            { key: 'B', text: 'giúp cuộc sống và công việc của con người thuận tiện hơn.' },
                            { key: 'C', text: 'chỉ có ích cho người sáng chế.' },
                            { key: 'D', text: 'khiến con người không cần sử dụng năng lượng.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Nghĩ về ích lợi thực tế của ánh sáng điện vào ban đêm đối với sinh hoạt, học tập và lao động.',
                        solution: 'Đáp án đúng là: B.<br>Bóng đèn giúp con người có ánh sáng vào buổi tối, nhờ đó sinh hoạt và làm việc thuận tiện hơn.'
                    },
                    {
                        id: 4, type: 'mcq', points: 10, level: 'Mức 1', tag: 'Thiết kế sản phẩm',
                        prompt: 'Câu 4. Thiết kế sản phẩm là quá trình nào sau đây?',
                        options: [
                            { key: 'A', text: 'Chọn mua một sản phẩm có sẵn.' },
                            { key: 'B', text: 'Tìm hiểu nhu cầu, đề xuất ý tưởng và tạo ra sản phẩm phù hợp.' },
                            { key: 'C', text: 'Chỉ trang trí sản phẩm sau khi làm xong.' },
                            { key: 'D', text: 'Sử dụng sản phẩm mà không cần tìm hiểu.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Thiết kế bắt đầu từ việc hiểu nhu cầu sử dụng, lên ý tưởng rồi tạo ra sản phẩm mới.',
                        solution: 'Đáp án đúng là: B.<br>Thiết kế sản phẩm là quá trình tìm hiểu nhu cầu, đề xuất ý tưởng và tạo ra sản phẩm phù hợp với nhu cầu đó.'
                    },
                    {
                        id: 5, type: 'mcq', points: 10, level: 'Mức 2', tag: 'Tìm hiểu thiết kế',
                        prompt: 'Câu 5. Trước khi thiết kế một sản phẩm mới, việc nào sau đây giúp em tìm hiểu thiết kế tốt hơn?',
                        options: [
                            { key: 'A', text: 'Tìm hiểu nhu cầu sử dụng và đặc điểm của những sản phẩm tương tự.' },
                            { key: 'B', text: 'Chọn màu sắc trước, không cần quan tâm sản phẩm dùng để làm gì.' },
                            { key: 'C', text: 'Làm sản phẩm ngay, không cần lên ý tưởng.' },
                            { key: 'D', text: 'Chỉ hỏi xem sản phẩm có đắt tiền hay không.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Để thiết kế hữu ích, trước tiên cần biết người dùng cần gì và các mẫu hiện có có ưu, nhược điểm gì.',
                        solution: 'Đáp án đúng là: A.<br>Tìm hiểu nhu cầu sử dụng và các sản phẩm tương tự giúp em biết sản phẩm cần có đặc điểm gì và có thể cải tiến ra sao.'
                    },
                    {
                        id: 6, type: 'mcq', points: 10, level: 'Mức 2', tag: 'Các bước thiết kế',
                        prompt: 'Câu 6. Việc nào sau đây là một bước trong quá trình thiết kế sản phẩm?',
                        options: [
                            { key: 'A', text: 'Vẽ phác thảo ý tưởng sản phẩm.' },
                            { key: 'B', text: 'Cất sản phẩm vào tủ ngay khi chưa làm xong.' },
                            { key: 'C', text: 'Bỏ qua việc thử nghiệm sản phẩm.' },
                            { key: 'D', text: 'Chọn sản phẩm chỉ vì bạn bè thích.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Trong quy trình thiết kế, ta cần thể hiện ý tưởng trên giấy trước khi bắt tay vào làm mẫu.',
                        solution: 'Đáp án đúng là: A.<br>Vẽ phác thảo ý tưởng là một bước giúp thể hiện hình dáng và cách làm sản phẩm trước khi chế tạo.'
                    },
                    {
                        id: 7, type: 'mcq', points: 10, level: 'Mức 2', tag: 'Sử dụng điện thoại',
                        prompt: 'Câu 7. Khi sử dụng điện thoại, em nên làm gì?',
                        options: [
                            { key: 'A', text: 'Nói chuyện rõ ràng, lịch sự và tập trung vào nội dung cần trao đổi.' },
                            { key: 'B', text: 'Tự ý cung cấp địa chỉ nhà cho người lạ gọi đến.' },
                            { key: 'C', text: 'Nói thật to ở nơi công cộng.' },
                            { key: 'D', text: 'Dùng điện thoại trong mọi lúc, kể cả khi đang học.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Chọn cách giao tiếp qua điện thoại vừa văn minh, lịch sự vừa bảo đảm an toàn thông tin cá nhân.',
                        solution: 'Đáp án đúng là: A.<br>Khi sử dụng điện thoại, cần nói chuyện rõ ràng, lịch sự và tập trung vào nội dung cần trao đổi. Không tiết lộ thông tin cá nhân cho người lạ.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần B: Tự luận (30đ)',
                title: 'B. Phần tự luận (30 điểm)',
                subtitle: 'Trả lời 3 câu hỏi tự luận vận dụng kiến thức Công nghệ 5 (3 câu × 10 điểm).',
                exercises: [
                    {
                        id: 8, type: 'open_text', points: 10, level: 'Mức 1', tag: 'Phẩm chất nhà sáng chế',
                        rows: 3,
                        placeholder: 'Nêu một phẩm chất cần có của nhà sáng chế và giải thích ngắn gọn...',
                        prompt: 'Câu 8 (1 điểm). Nêu một phẩm chất cần có của nhà sáng chế.',
                        criteria: [
                            {
                                points: 5,
                                minWords: 3,
                                anyKeywords: ['kiên trì', 'sáng tạo', 'tò mò', 'ham học hỏi', 'chăm chỉ', 'quan sát', 'nhẫn nại', 'đam mê', 'cẩn thận'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu đúng một phẩm chất tiêu biểu của nhà sáng chế đã học.'
                            },
                            {
                                points: 5,
                                minWords: 7,
                                hint: 'Em hãy viết thành câu hoàn chỉnh và nêu ngắn gọn vì sao nhà sáng chế cần phẩm chất đó.'
                            }
                        ],
                        guidance: 'Em hãy chọn một phẩm chất quan trọng giúp nhà sáng chế vượt qua khó khăn khi thử nghiệm và giải thích ngắn gọn bằng một câu.',
                        solution: 'Nhà sáng chế cần kiên trì.<br>Khi gặp khó khăn hoặc sản phẩm chưa hoạt động như mong muốn, người sáng chế cần cố gắng tìm cách sửa đổi và thử nghiệm lại.'
                    },
                    {
                        id: 9, type: 'open_text', points: 10, level: 'Mức 2', tag: 'Yêu cầu thiết kế',
                        rows: 4,
                        placeholder: 'Nêu các yêu cầu đối với chiếc hộp đựng bút để trên bàn học...',
                        prompt: 'Câu 9 (1 điểm). Em được giao thiết kế một chiếc hộp đựng bút để trên bàn học. Hãy nêu yêu cầu mà sản phẩm cần đáp ứng.',
                        criteria: [
                            {
                                points: 5,
                                minWords: 8,
                                anyKeywords: ['kích thước', 'chắc chắn', 'bền', 'gọn', 'vừa', 'đựng bút', 'không đổ'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu yêu cầu về công năng, độ bền hoặc kích thước của chiếc hộp trên bàn học.'
                            },
                            {
                                points: 5,
                                minWords: 12,
                                anyKeywords: ['an toàn', 'sắc nhọn', 'màu sắc', 'trang trí', 'đẹp', 'tiện', 'dễ lấy', 'thẩm mĩ'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu thêm yêu cầu về độ an toàn, sự tiện lợi hoặc tính thẩm mĩ của sản phẩm.'
                            }
                        ],
                        guidance: 'Khi nêu yêu cầu thiết kế đồ dùng học tập, em cần nghĩ đến kích thước, độ chắc chắn, tính an toàn, sự tiện dụng và hình thức bên ngoài.',
                        solution: 'Chiếc hộp cần có kích thước phù hợp để đựng bút và đặt vừa trên bàn học; có đáy chắc chắn để không dễ đổ; các cạnh không sắc nhọn; dễ lấy và cất bút.<br>Hộp cũng nên bền, gọn gàng và có màu sắc hoặc cách trang trí phù hợp với sở thích.'
                    },
                    {
                        id: 10, type: 'open_text', points: 10, level: 'Mức 3', tag: 'An toàn khi dùng điện thoại',
                        rows: 4,
                        placeholder: 'Nêu cách em xử lí khi người lạ gọi điện hỏi thông tin riêng tư...',
                        prompt: 'Câu 10 (1 điểm). Khi ở nhà một mình, em nhận được cuộc gọi từ một người lạ. Người đó hỏi địa chỉ nhà và thời gian bố mẹ em đi vắng. Em sẽ xử lí tình huống này như thế nào?',
                        criteria: [
                            {
                                points: 5,
                                minWords: 8,
                                anyKeywords: ['không cung cấp', 'không tiết lộ', 'không cho biết', 'không trả lời', 'từ chối', 'tắt máy', 'kết thúc', 'cúp máy'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu rõ cách ứng xử với yêu cầu hỏi thông tin riêng tư của người lạ và cách dừng cuộc gọi.'
                            },
                            {
                                points: 5,
                                minWords: 12,
                                anyKeywords: ['bố mẹ', 'ba mẹ', 'người lớn', 'người thân', 'báo ngay', 'gọi điện', 'thông báo'],
                                minKeywordMatches: 1,
                                hint: 'Sau khi kết thúc cuộc gọi, em cần liên hệ với ai để đảm bảo an toàn?'
                            }
                        ],
                        guidance: 'Hãy trình bày theo 3 bước: thái độ đối với thông tin riêng tư, cách lịch sự kết thúc cuộc gọi và việc cần làm ngay sau đó.',
                        solution: '- Em sẽ không cung cấp địa chỉ nhà hoặc thời gian bố mẹ vắng nhà.<br>- Em có thể nói: “Cháu không thể cung cấp thông tin này ạ,” rồi kết thúc cuộc gọi.<br>- Sau đó, em báo ngay cho bố mẹ hoặc người lớn đáng tin cậy và làm theo hướng dẫn của họ.'
                    }
                ]
            }
        ]
    });
})();
