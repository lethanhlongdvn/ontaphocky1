/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 - Môn Lịch sử và Địa lý - Đề 4
 * Nguồn: Đề kiểm tra học kì 1 Lịch sử và Địa lí 5 – Kết nối tri thức (Đề số 2)
 * Cấu trúc: Phần I Trắc nghiệm (12 câu × 5đ = 60đ) + Phần II Đúng/Sai (1 câu = 10đ) + Phần III Tự luận (2 câu × 15đ = 30đ) = 100 điểm.
 */
(function () {
    'use strict';

    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('lichsudiali', 'de4', {
        title: 'Đề 4',
        shortTitle: 'Đề 4',
        subtitle: 'Đề kiểm tra cuối HK1 Lịch sử & Địa lí 5 Kết nối tri thức (2026 – 2027): Trắc nghiệm, Đúng/Sai & Tự luận',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm (60đ)',
                title: 'Phần I: Câu trắc nghiệm nhiều phương án lựa chọn (60 điểm)',
                subtitle: 'Chọn phương án trả lời đúng cho mỗi câu hỏi từ Câu 1 đến Câu 12 (12 câu × 5 điểm).',
                exercises: [
                    {
                        id: 1, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Vương quốc Chăm-pa',
                        prompt: 'Câu 1: Đâu là tháp Chăm-pa tiêu biểu?',
                        options: [
                            { key: 'A', text: 'Tháp Khương Mỹ.' },
                            { key: 'B', text: 'Tháp Nhạn.' },
                            { key: 'C', text: 'Tháp Mỹ Sơn.' },
                            { key: 'D', text: 'Tháp Bánh Ít.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Em hãy nhớ lại tên ngôi tháp cổ Chăm-pa nổi tiếng được giới thiệu là một trong những tháp đẹp và tiêu biểu nhất trong bài Vương quốc Chăm-pa.',
                        solution: 'Đáp án đúng là B (Tháp Nhạn).<br>Trong các công trình kiến trúc Chăm-pa cổ còn lưu giữ đến ngày nay, Tháp Nhạn là một trong những tháp cổ và đẹp nhất, được xem là tháp Chăm-pa tiêu biểu.'
                    },
                    {
                        id: 2, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Thiên nhiên Việt Nam',
                        prompt: 'Câu 2: Lượng nước sông của nước ta thay đổi theo yếu tố nào?',
                        options: [
                            { key: 'A', text: 'Theo khí hậu vùng miền.' },
                            { key: 'B', text: 'Địa hình Bắc - Nam.' },
                            { key: 'C', text: 'Mùa trong năm.' },
                            { key: 'D', text: 'Tháng trong năm.' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Nước ta có hai mùa mưa và khô rõ rệt. Hãy nghĩ xem lượng nước sông thay đổi lớn nhất theo chu kì thời gian nào.',
                        solution: 'Đáp án đúng là C.<br>Nước ta có mùa mưa và mùa khô rõ rệt nên lượng nước sông thay đổi theo mùa trong năm (nhiều vào mùa mưa, ít vào mùa khô).'
                    },
                    {
                        id: 3, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Biển, đảo Việt Nam',
                        prompt: 'Câu 3: Đội Hoàng Sa và Bắc Hải được thành lập dưới thời nào?',
                        options: [
                            { key: 'A', text: 'Chúa Trịnh.' },
                            { key: 'B', text: 'Vua Lý.' },
                            { key: 'C', text: 'Vua Lê.' },
                            { key: 'D', text: 'Chúa Nguyễn.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Hãy nhớ lại giai đoạn thế kỉ XVII ở Đàng Trong khi các lực lượng ra quần đảo Hoàng Sa và Trường Sa khai thác sản vật, thực thi chủ quyền.',
                        solution: 'Đáp án đúng là D.<br>Từ thế kỉ XVII, chúa Nguyễn đã cho lập Đội Hoàng Sa và sau đó lập thêm Đội Bắc Hải để khai thác sản vật và thực thi chủ quyền trên quần đảo Hoàng Sa và quần đảo Trường Sa.'
                    },
                    {
                        id: 4, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Dân cư và dân tộc',
                        prompt: 'Câu 4: Việt Nam có bao nhiêu dân tộc?',
                        options: [
                            { key: 'A', text: '54 dân tộc.' },
                            { key: 'B', text: '55 dân tộc.' },
                            { key: 'C', text: '56 dân tộc.' },
                            { key: 'D', text: '57 dân tộc.' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Đây là con số quen thuộc về đại gia đình các dân tộc anh em cùng sinh sống trên đất nước Việt Nam.',
                        solution: 'Đáp án đúng là A.<br>Việt Nam có 54 dân tộc anh em cùng sinh sống, tạo nên bản sắc văn hóa đa dạng và thống nhất.'
                    },
                    {
                        id: 5, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Phân bố dân cư',
                        prompt: 'Câu 5: Dân cư Việt Nam phân bố thưa thớt ở khu vực nào?',
                        options: [
                            { key: 'A', text: 'Đồng bằng.' },
                            { key: 'B', text: 'Thành thị.' },
                            { key: 'C', text: 'Ven biển.' },
                            { key: 'D', text: 'Miền núi.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'So sánh điều kiện địa hình, giao thông và sản xuất giữa các vùng để tìm nơi khó tập trung đông dân.',
                        solution: 'Đáp án đúng là D.<br>Ở miền núi, địa hình hiểm trở và giao thông khó khăn hơn nên dân cư phân bố thưa thớt hơn so với đồng bằng, thành thị và vùng ven biển.'
                    },
                    {
                        id: 6, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Văn Lang – Âu Lạc',
                        prompt: 'Câu 6: Truyền thuyết Thánh gióng và Sự tích Nỏ Thần đều có nội dung phản ánh về',
                        options: [
                            { key: 'A', text: 'sự nỗ lực trong chế ngự thiên tai của người Việt cổ.' },
                            { key: 'B', text: 'sự nỗ lực trong lao động sản xuất của người Việt cổ.' },
                            { key: 'C', text: 'tinh thần đoàn kết trong xóm làng của người Việt cổ.' },
                            { key: 'D', text: 'cuộc kháng chiến chống ngoại xâm bảo vệ đất nước.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Em hãy nhớ lại kẻ thù và nhiệm vụ chính của Thánh Gióng cũng như An Dương Vương trong hai truyền thuyết trên.',
                        solution: 'Đáp án đúng là D.<br>Cả truyền thuyết Thánh Gióng và Sự tích Nỏ Thần đều phản ánh tinh thần đấu tranh chống giặc ngoại xâm, bảo vệ đất nước của người Việt cổ.'
                    },
                    {
                        id: 7, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Địa hình Việt Nam',
                        prompt: 'Câu 7: Trên phần đất liền nước ta có',
                        options: [
                            { key: 'A', text: '1/2 diện tích là đồng bằng, 1/2 diện tích là đồi núi.' },
                            { key: 'B', text: '1/4 diện tích là đồng bằng, 3/4 diện tích là đồi núi.' },
                            { key: 'C', text: '3/4 diện tích là đồng bằng, 1/4 diện tích là đồi núi.' },
                            { key: 'D', text: '2/3 diện tích là đồng bằng, 1/3 diện tích là đồi núi.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Trên đất liền Việt Nam, diện tích đồi núi chiếm phần lớn hơn hay đồng bằng chiếm phần lớn hơn?',
                        solution: 'Đáp án đúng là B.<br>Trên phần đất liền nước ta, 3/4 diện tích là đồi núi (chủ yếu đồi núi thấp) và 1/4 diện tích là đồng bằng.'
                    },
                    {
                        id: 8, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Nhà nước Âu Lạc',
                        prompt: 'Câu 8: Ai là người đứng đầu nhà nước Âu Lạc?',
                        options: [
                            { key: 'A', text: 'Hùng Vương.' },
                            { key: 'B', text: 'An Dương Vương.' },
                            { key: 'C', text: 'Kinh Dương Vương.' },
                            { key: 'D', text: 'Hùng Hiền Vương.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Phân biệt giữa vị vua đứng đầu nhà nước Văn Lang và vị vua lập nên kinh đô Cổ Loa của nhà nước Âu Lạc.',
                        solution: 'Đáp án đúng là B.<br>Năm 208 TCN, Thục Phán xưng là An Dương Vương, lập ra nhà nước Âu Lạc và đóng đô ở Cổ Loa.'
                    },
                    {
                        id: 9, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Nhà nước Văn Lang',
                        prompt: 'Câu 9: Sự xuất hiện của nhà nước Văn Lang được phản ánh qua truyền thuyết nào?',
                        options: [
                            { key: 'A', text: 'Sơn Tinh Thủy Tinh.' },
                            { key: 'B', text: 'Con Rồng cháu Tiên.' },
                            { key: 'C', text: 'Thánh Gióng.' },
                            { key: 'D', text: 'Thành Cổ Loa.' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Hãy nhớ tới câu chuyện kể về cội nguồn của dân tộc Việt và các vua Hùng.',
                        solution: 'Đáp án đúng là B.<br>Sự ra đời của nhà nước Văn Lang được phản ánh qua truyền thuyết “Con Rồng cháu Tiên” và các bằng chứng khảo cổ văn hóa Đông Sơn.'
                    },
                    {
                        id: 10, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Triều Trần',
                        prompt: 'Câu 10: Ý nào sau đây không đúng khi nói về Triều Trần?',
                        options: [
                            { key: 'A', text: 'Dưới triều đại này, các vua từng bước tiến hành công cuộc xây dựng đất nước.' },
                            { key: 'B', text: 'Các vua thường nhường ngôi cho con sau một thời gian trị vì.' },
                            { key: 'C', text: 'Năm 1258, Triều Trần được thành lập.' },
                            { key: 'D', text: 'Sau khi nhường ngôi cho con, các vua trở thành Thái Thượng hoàng.' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Chú ý phân biệt năm thành lập Triều Trần với năm diễn ra cuộc kháng chiến chống quân Mông Cổ lần thứ nhất.',
                        solution: 'Đáp án đúng là C.<br>Triều Trần được thành lập vào năm 1226 (khi Lý Chiêu Hoàng nhường ngôi cho Trần Cảnh), không phải năm 1258.'
                    },
                    {
                        id: 11, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Đặc điểm dân số',
                        prompt: 'Câu 11: Phát biểu nào đúng về đặc điểm dân số nước ta?',
                        options: [
                            { key: 'A', text: 'Việt Nam là nước ít dân nhất thế giới.' },
                            { key: 'B', text: 'Dân số nước ta có xu hướng giảm.' },
                            { key: 'C', text: 'Việt Nam là nước đông dân trên thế giới.' },
                            { key: 'D', text: 'Dân số nước ta luôn ổn định qua các năm.' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Loại trừ các phát biểu trái ngược với thực tế dân số Việt Nam trên 100 triệu người.',
                        solution: 'Đáp án đúng là C.<br>Việt Nam là nước đông dân trên thế giới, dân số vẫn có xu hướng tăng.'
                    },
                    {
                        id: 12, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Vị trí địa lí',
                        prompt: 'Câu 12: Vị trí địa lí có ảnh hưởng như thế nào đến hoạt động sản xuất ở nước ta?',
                        options: [
                            { key: 'A', text: 'Thích hợp phát triển cây trồng, vật nuôi vùng ôn đới.' },
                            { key: 'B', text: 'Thích hợp phát triển cây trồng, vật nuôi vùng hàn đới.' },
                            { key: 'C', text: 'Thích hợp phát triển cây trồng, vật nuôi vùng cực.' },
                            { key: 'D', text: 'Thích hợp phát triển cây trồng, vật nuôi vùng nhiệt đới.' }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Xác định đới khí hậu mà lãnh thổ Việt Nam nằm trong đó để chọn nhóm cây trồng, vật nuôi phù hợp.',
                        solution: 'Đáp án đúng là D.<br>Việt Nam nằm trong vùng khí hậu nhiệt đới gió mùa nên thích hợp phát triển các loại cây trồng, vật nuôi vùng nhiệt đới.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Đúng / Sai (10đ)',
                title: 'Phần II: Câu trắc nghiệm đúng sai (10 điểm)',
                subtitle: 'Đọc đoạn thông tin lịch sử và lựa chọn Đúng (Đ) hoặc Sai (S) ở các ý a), b), c), d).',
                exercises: [
                    {
                        id: 13, type: 'truefalse', points: 10, level: 'Mức 2', tag: 'Chủ quyền biển đảo',
                        passage: 'Thông tin. “Từ thế kỉ XVII, chúa Nguyễn đã cho lập Đội Hoàng Sa, sau đó lập thêm Đội Bắc Hải (do Đội Hoàng Sa kiêm quản) để khai thác sản vật và thực thi chủ quyền trên quần đảo Hoàng Sa và quần đảo Trường Sa”.',
                        prompt: 'Câu 13: Đọc thông tin và điền đúng (Đ) hoặc sai (S) vào mỗi ý dưới đây:',
                        items: [
                            { key: 'a', text: 'Đội Hoàng Sa và Đội Bắc Hải cùng được thành lập dưới thời chúa Nguyễn.', answer: 'Đ' },
                            { key: 'b', text: 'Đội Hoàng Sa và Đội Bắc Hải là hai đội độc lập, có chức năng và hoạt động riêng biệt.', answer: 'S' },
                            { key: 'c', text: 'Đội Hoàng Sa và Đội Bắc Hải được thành lập chỉ để khai thác sản vật.', answer: 'S' },
                            { key: 'd', text: 'Từ thế kỉ XVII, nhân dân Việt Nam đã có nhiều hoạt động nhằm xác lập và thực thi chủ quyền tại hai quần đảo Hoàng Sa và Trường Sa.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a-Đ, b-S, c-S, d-Đ',
                        guidance: 'Đọc thật kĩ cụm từ trong ngoặc “(do Đội Hoàng Sa kiêm quản)” và mục đích đầy đủ ghi sau chữ “để” trong đoạn thông tin.',
                        solution: 'a) Đúng — Đội Hoàng Sa lập trước, Đội Bắc Hải lập thêm sau, đều dưới thời chúa Nguyễn.<br>b) Sai — Đội Bắc Hải do Đội Hoàng Sa kiêm quản, không phải hai đội hoàn toàn độc lập.<br>c) Sai — hai đội không chỉ khai thác sản vật mà còn thực thi chủ quyền.<br>d) Đúng — các hoạt động này góp phần xác lập và thực thi chủ quyền tại hai quần đảo Hoàng Sa và Trường Sa.'
                    }
                ]
            },
            {
                id: 3,
                shortTitle: 'Phần III: Tự luận (30đ)',
                title: 'Phần III: Tự luận (30 điểm)',
                subtitle: 'Trình bày câu trả lời tự luận cho 2 câu hỏi tổng hợp kiến thức Địa lí & Lịch sử.',
                exercises: [
                    {
                        id: 14, type: 'open_text', points: 15, level: 'Mức 2', tag: 'Quốc kì, Quốc huy, Quốc ca',
                        rows: 5,
                        placeholder: 'Mô tả và nêu ý nghĩa của Quốc kì, Quốc huy và Quốc ca Việt Nam...',
                        prompt: 'Câu 14: Em hãy mô tả và cho biết ý nghĩa của Quốc kì, Quốc huy, Quốc ca nước Cộng hòa xã hội chủ nghĩa Việt Nam.',
                        criteria: [
                            {
                                points: 5,
                                minWords: 12,
                                anyKeywords: ['quốc kì', 'nền đỏ', 'sao vàng'],
                                minKeywordMatches: 2,
                                hint: 'Em cần mô tả hình dáng, màu sắc và ý nghĩa của Quốc kì Việt Nam.'
                            },
                            {
                                points: 5,
                                minWords: 18,
                                anyKeywords: ['quốc huy', 'bông lúa', 'bánh xe', 'hình tròn'],
                                minKeywordMatches: 2,
                                hint: 'Em cần mô tả các chi tiết biểu tượng và ý nghĩa của Quốc huy Việt Nam.'
                            },
                            {
                                points: 5,
                                minWords: 22,
                                anyKeywords: ['quốc ca', 'tiến quân ca', 'độc lập', 'hòa bình', 'thống nhất', 'tự do'],
                                minKeywordMatches: 2,
                                hint: 'Em cần nêu tên bài hát Quốc ca và ý nghĩa thiêng liêng của các biểu tượng quốc gia.'
                            }
                        ],
                        guidance: 'Hãy trình bày đủ 3 mục riêng biệt:<br>- Quốc kì (hình dạng, màu sắc, ý nghĩa).<br>- Quốc huy (hình dạng, các chi tiết biểu tượng, ý nghĩa).<br>- Quốc ca (tên bài hát và ý nghĩa).',
                        solution: '*Quốc kì: Hình chữ nhật, chiều rộng bằng 2/3 chiều dài, nền đỏ, ở giữa có ngôi sao vàng năm cánh; thể hiện sự thống nhất, độc lập, tự chủ và hòa bình của dân tộc Việt Nam.<br>*Quốc huy: Hình tròn, nền đỏ, giữa có ngôi sao vàng năm cánh, xung quanh có bông lúa, ở dưới có nửa bánh xe răng và dòng chữ Cộng hòa xã hội chủ nghĩa Việt Nam; thể hiện khát vọng hòa bình, độc lập, tự do và phát triển thịnh vượng.<br>*Quốc ca: Nhạc và lời bài Tiến quân ca; thể hiện sự hi sinh, chiến thắng vinh quang của thế hệ đi trước và khát vọng độc lập, tự do, phát triển của Việt Nam.'
                    },
                    {
                        id: 15, type: 'open_text', points: 15, level: 'Mức 2', tag: 'Tài nguyên & thiên tai',
                        rows: 4,
                        placeholder: 'Nêu các biện pháp bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai...',
                        prompt: 'Câu 15: Em hãy nêu một số biện pháp bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai.',
                        criteria: [
                            {
                                points: 5,
                                minWords: 10,
                                anyKeywords: ['tiết kiệm', 'hợp lí', 'tài nguyên', 'năng lượng tái tạo'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu biện pháp khai thác và sử dụng tài nguyên thiên nhiên hợp lí.'
                            },
                            {
                                points: 5,
                                minWords: 12,
                                anyKeywords: ['trồng rừng', 'bảo vệ rừng', 'trồng cây'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy nêu biện pháp gắn với bảo vệ và phát triển cây xanh, rừng phòng hộ.'
                            },
                            {
                                points: 5,
                                minWords: 15,
                                anyKeywords: ['thủy lợi', 'dự báo', 'cảnh báo', 'kĩ năng', 'phòng chống', 'phòng, chống', 'thiên tai', 'ý thức'],
                                minKeywordMatches: 1,
                                hint: 'Em hãy bổ sung biện pháp chuẩn bị, rèn kĩ năng hoặc công trình phòng, chống thiên tai.'
                            }
                        ],
                        guidance: 'Em nên nêu cả nhóm biện pháp sử dụng, bảo vệ tài nguyên thiên nhiên (rừng, nước, năng lượng) và nhóm biện pháp phòng, chống thiên tai.',
                        solution: 'Một số biện pháp bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai:<br>- Khai thác hợp lí, sử dụng tiết kiệm và hiệu quả tài nguyên.<br>- Trồng rừng và bảo vệ rừng.<br>- Sử dụng các nguồn năng lượng tái tạo (năng lượng gió, năng lượng mặt trời,…).<br>- Xây dựng các công trình thủy lợi.<br>- Giáo dục ý thức bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai.<br>- Rèn luyện các kĩ năng phòng, chống thiên tai.<br>- Dự báo và cảnh báo sớm về thiên tai,…'
                    }
                ]
            }
        ]
    });
})();
