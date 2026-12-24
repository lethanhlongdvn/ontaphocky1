/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Tiếng Việt - Đề 4 (Đề chính thức Sở GD&ĐT TP. Hồ Chí Minh — Năm học 2026–2027)
 * Cấu trúc 100 điểm: Phần I Đọc hiểu (50đ) + Phần II LTVC (30đ) + Phần III Kiểm tra Viết (20đ) = 100đ
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    const READING_PASSAGE = [
        'KHÚC CA RỪNG XANH',
        '',
        'Mẹ ơi! Mẹ thấy không',
        'Cả khu rừng đang hát',
        'Lá rung lên khúc nhạc',
        'Nghe xôn xao, xôn xao',
        '',
        'Có tiếng suối rì rào',
        'Dặt dìu và khe khẽ',
        'Tiếng cỏ xanh nhè nhẹ',
        'Mềm mại và du dương',
        '',
        'Lũ chim chóc ven đường',
        'Cứ véo von trầm bổng',
        'Rừng thông cao lồng lộng',
        'Hát vi vu thầm thì',
        '',
        'Ồ, tiếng vó ngựa phi',
        'Hí vang lừng núi biếc',
        'Nai gọi bạn da diết',
        'Thăm thẳm phía rừng xa',
        '',
        'Rừng cất lên bài ca',
        'Thân thương mà hùng vĩ',
        'Thật bình yên mẹ nhỉ',
        'Khúc hát của rừng xanh.',
        '',
        '(Phạm Anh Xuân — Tập thơ Chú cá con và ngôi sao nhỏ, Nhà xuất bản Kim Đồng, 2025)'
    ].join('\n');

    window.OntapHK1ExamStore.register('tiengviet', 'de4', {
        subjectId: 'tiengviet',
        examId: 'de4',
        title: 'Đề 4',
        shortTitle: 'Đề 4',
        subtitle: 'Đề kiểm tra cuối HK1 Sở GD&ĐT TP. Hồ Chí Minh (2026 – 2027): Thơ "Khúc ca rừng xanh", LTVC & Luyện viết.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Đọc hiểu (50đ)',
                title: 'Phần I: Đọc hiểu văn bản — Khúc ca rừng xanh (50 điểm)',
                subtitle: 'Đọc thầm bài thơ "Khúc ca rừng xanh" và thực hiện các yêu cầu từ Câu 1 đến Câu 7 (Theo đề chính thức Sở GD&ĐT TP.HCM 2026–2027).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đọc hiểu chi tiết',
                        passage: READING_PASSAGE,
                        prompt: 'Bạn nhỏ trong bài thơ muốn mẹ cảm nhận điều gì?',
                        options: [
                            { key: 'A', text: 'Bạn nhỏ đang đi vào rừng.' },
                            { key: 'B', text: 'Cả khu rừng đang hát.' },
                            { key: 'C', text: 'Khu rừng thật thân thương.' },
                            { key: 'D', text: 'Các sự vật chào đón bạn nhỏ.' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Cả khu rừng đang hát.)',
                        guidance: 'Em hãy đọc kĩ hai dòng thơ mở đầu của khổ thơ thứ nhất để tìm điều bạn nhỏ muốn mẹ cùng cảm nhận.',
                        solution: 'Đáp án đúng là B.<br>Hai dòng thơ mở đầu "Mẹ ơi! Mẹ thấy không / Cả khu rừng đang hát" cho thấy bạn nhỏ muốn mẹ cùng cảm nhận tiếng hát của cả khu rừng.<br>Chúc mừng em!'
                    },
                    {
                        id: 2,
                        type: 'match',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Nối sự vật với âm thanh',
                        prompt: 'Mỗi sự vật dưới đây góp những âm thanh gì vào khúc hát của khu rừng? Nối mỗi sự vật ở cột A với một từ ngữ phù hợp ở cột B:',
                        leftHeader: 'Cột A (Sự vật)',
                        rightHeader: 'Cột B (Âm thanh trong khúc hát)',
                        pairs: [
                            { key: '1', left: 'lá', answer: 'b' },
                            { key: '2', left: 'suối', answer: 'c' },
                            { key: '3', left: 'cỏ', answer: 'd' },
                            { key: '4', left: 'thông', answer: 'a' }
                        ],
                        options: [
                            { key: 'a', text: 'vi vu, thầm thì' },
                            { key: 'b', text: 'xôn xao, xôn xao' },
                            { key: 'c', text: 'rì rào, dặt dìu, khe khẽ' },
                            { key: 'd', text: 'nhè nhẹ, mềm mại, du dương' }
                        ],
                        displayAnswer: '1 - b ; 2 - c ; 3 - d ; 4 - a',
                        guidance: 'Em đọc lần lượt ba khổ thơ đầu, quan sát các từ ngữ gợi tả âm thanh đi kèm ngay sau từng sự vật để nối đúng cặp.',
                        solution: 'Cặp nối đúng là: 1 - b (lá: xôn xao, xôn xao); 2 - c (suối: rì rào, dặt dìu, khe khẽ); 3 - d (cỏ: nhè nhẹ, mềm mại, du dương); 4 - a (thông: vi vu, thầm thì).<br>Rất chính xác!'
                    },
                    {
                        id: 3,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Từ ngữ gợi tả âm thanh loài vật',
                        prompt: 'Tác giả sử dụng những từ nào để gợi tả khúc hát của mỗi loài vật? Viết tiếp câu trả lời của em:',
                        items: [
                            { label: 'a) Chim chóc:', blank: 0 },
                            { label: 'b) Ngựa:', blank: 1 },
                            { label: 'c) Nai:', blank: 2 }
                        ],
                        blanks: [
                            {
                                answer: 'véo von, trầm bổng',
                                accepted: ['véo von, trầm bổng', 'véo von trầm bổng', 'trầm bổng, véo von', 'cứ véo von trầm bổng'],
                                placeholder: 'Từ gợi tả tiếng chim...'
                            },
                            {
                                answer: 'hí vang lừng',
                                accepted: ['vang lừng', 'hí vang lừng', 'hí vang', 'vó ngựa phi, hí vang', 'vó ngựa phi, hí vang lừng', 'tiếng vó ngựa phi, hí vang lừng'],
                                placeholder: 'Từ gợi tả tiếng ngựa...'
                            },
                            {
                                answer: 'gọi bạn da diết',
                                accepted: ['da diết', 'gọi bạn da diết'],
                                placeholder: 'Từ gợi tả tiếng nai...'
                            }
                        ],
                        displayAnswer: 'Chim chóc: véo von, trầm bổng ; Ngựa: (hí) vang lừng ; Nai: (gọi bạn) da diết',
                        guidance: 'Em hãy đọc lại khổ thơ thứ 3 và khổ thơ thứ 4 để tìm đúng các từ ngữ miêu tả âm thanh của chim chóc, ngựa và nai.',
                        solution: '• Chim chóc: véo von, trầm bổng.<br>• Ngựa: (hí) vang lừng.<br>• Nai: (gọi bạn) da diết.<br>Chúc mừng em đã tìm đúng!'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đặc điểm bài ca của rừng',
                        prompt: 'Theo bạn nhỏ, bài ca của rừng có đặc điểm gì?',
                        options: [
                            { key: 'A', text: 'Du dương, hùng vĩ và bình yên.' },
                            { key: 'B', text: 'Trầm bổng, hùng vĩ và bình yên.' },
                            { key: 'C', text: 'Thăm thẳm, hùng vĩ và bình yên.' },
                            { key: 'D', text: 'Thân thương, hùng vĩ và bình yên.' }
                        ],
                        answer: 'D',
                        displayAnswer: 'D (Thân thương, hùng vĩ và bình yên.)',
                        guidance: 'Em hãy đọc kĩ ba dòng thơ đầu của khổ thơ cuối cùng để chọn phương án nêu đầy đủ và chính xác nhất.',
                        solution: 'Đáp án đúng là D.<br>Khổ thơ cuối miêu tả trực tiếp bài ca của rừng bằng ba đặc điểm: thân thương, hùng vĩ và bình yên.<br>Tuyệt vời!'
                    },
                    {
                        id: 5,
                        type: 'open_text',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Nội dung khổ thơ cuối (Tự luận)',
                        prompt: 'Theo em, khổ thơ cuối bài nói về điều gì?',
                        placeholder: 'Viết 1–2 câu nêu nội dung của khổ thơ cuối và cảm nhận của em...',
                        rows: 3,
                        criteria: [
                            {
                                points: 5,
                                minWords: 6,
                                hint: '• Câu trả lời còn quá ngắn; em hãy diễn đạt thành câu văn hoàn chỉnh (tối thiểu 6 tiếng) đúng ngữ pháp nhé.'
                            },
                            {
                                points: 2.5,
                                anyKeywords: ['thân thương', 'hùng vĩ', 'bình yên', 'vẻ đẹp', 'êm đềm', 'tươi đẹp'],
                                hint: '• Em hãy nêu rõ đặc điểm, vẻ đẹp của bài ca hoặc khu rừng được gợi ra trong khổ thơ cuối.'
                            },
                            {
                                points: 2.5,
                                anyKeywords: ['yêu', 'tình cảm', 'say mê', 'gắn bó', 'trân trọng', 'thiên nhiên', 'khúc hát', 'bài ca', 'khúc ca'],
                                hint: '• Em hãy nêu thêm ý cảm nhận về khúc hát của rừng xanh hoặc tình cảm của bạn nhỏ dành cho thiên nhiên, khu rừng.'
                            }
                        ],
                        displayAnswer: 'Khúc hát của rừng vừa thân thương, hùng vĩ, vừa bình yên; qua đó thể hiện tình yêu thiên nhiên của bạn nhỏ.',
                        guidance: 'Em hãy diễn đạt bằng lời văn của mình gồm hai ý: nội dung nổi bật của khổ thơ cuối và tình cảm của bạn nhỏ đối với khu rừng.',
                        solution: 'Gợi ý trả lời tham khảo:<br>Khổ thơ cuối nói về vẻ đẹp của khúc hát rừng xanh: vừa thân thương, hùng vĩ, vừa bình yên. Qua đó, bạn nhỏ thể hiện tình yêu và sự say mê trước vẻ đẹp của thiên nhiên.<br>Chúc mừng em đã trình bày tốt!'
                    },
                    {
                        id: 6,
                        type: 'open_text',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Cảm nhận hình ảnh, âm thanh (Tự luận)',
                        prompt: 'Em thích âm thanh hoặc hình ảnh nào trong bài thơ? Vì sao?',
                        placeholder: 'VD: Em thích âm thanh / hình ảnh ... vì ...',
                        rows: 3,
                        criteria: [
                            {
                                points: 2.5,
                                anyKeywords: ['lá', 'xôn xao', 'khúc nhạc', 'suối', 'rì rào', 'dặt dìu', 'khe khẽ', 'cỏ', 'nhè nhẹ', 'mềm mại', 'du dương', 'chim', 'véo von', 'trầm bổng', 'thông', 'lồng lộng', 'vi vu', 'thầm thì', 'ngựa', 'vó ngựa', 'hí', 'vang lừng', 'núi biếc', 'nai', 'da diết', 'thăm thẳm', 'rừng xanh', 'bài ca', 'khúc hát'],
                                hint: '• Em cần nêu cụ thể ít nhất một âm thanh hoặc hình ảnh có xuất hiện trong bài thơ mà em thích.'
                            },
                            {
                                points: 2.5,
                                minWords: 8,
                                hint: '• Em hãy viết thành câu văn đầy đủ ý (tối thiểu 8 tiếng), gồm cả hình ảnh yêu thích và lời giải thích.'
                            },
                            {
                                points: 5,
                                anyKeywords: ['vì', 'bởi', 'do', 'giúp', 'khiến', 'làm cho', 'gợi', 'mang lại', 'nghe', 'cảm thấy', 'tưởng tượng', 'êm dịu', 'nhẹ nhàng', 'vui', 'sinh động', 'bình yên', 'trong trẻo', 'cao rộng', 'đẹp', 'hay', 'dễ chịu'],
                                hint: '• Em nhớ giải thích rõ lí do "Vì sao" mình thích âm thanh hoặc hình ảnh đó nhé.'
                            }
                        ],
                        displayAnswer: 'Nêu 1 âm thanh/hình ảnh trong bài thơ và giải thích lí do hợp lí.',
                        guidance: 'Em hãy chọn một hình ảnh hoặc âm thanh cụ thể trong bài thơ rồi nêu lí do hợp lí khiến em yêu thích chi tiết đó.',
                        solution: 'Gợi ý trả lời tham khảo:<br>Em thích tiếng suối rì rào, khe khẽ trong bài thơ vì âm thanh ấy nhẹ nhàng, êm dịu, giúp em tưởng tượng ra dòng suối trong veo đang chảy giữa khu rừng và cảm thấy thật bình yên.<br>Rất đáng khen!'
                    },
                    {
                        id: 7,
                        type: 'open_text',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Bày tỏ ý kiến cá nhân (Tự luận)',
                        prompt: 'Em có muốn được cảm nhận “khúc ca rừng xanh” không? Vì sao?',
                        placeholder: 'Nêu rõ ý kiến của em (muốn / không muốn) và giải thích lí do...',
                        rows: 3,
                        criteria: [
                            {
                                points: 2.5,
                                anyKeywords: ['muốn', 'có', 'thích', 'mong', 'ước', 'không'],
                                hint: '• Em hãy khẳng định rõ ý kiến cá nhân là có muốn (hoặc không muốn) cảm nhận khúc ca rừng xanh.'
                            },
                            {
                                points: 5,
                                anyKeywords: ['vì', 'bởi', 'do', 'để', 'giúp', 'khiến', 'làm cho', 'lắng nghe', 'thiên nhiên', 'bình yên', 'vui tươi', 'sinh động', 'mới mẻ', 'trong lành', 'thư giãn', 'yêu', 'bảo vệ', 'đẹp', 'thú vị'],
                                hint: '• Em hãy giải thích lí do hợp lí, thuyết phục cho ý kiến của mình (dùng từ "vì...", "để...", "giúp...").'
                            },
                            {
                                points: 2.5,
                                minWords: 8,
                                hint: '• Em hãy trả lời thành câu hoàn chỉnh, đúng ngữ pháp (tối thiểu 8 tiếng).'
                            }
                        ],
                        displayAnswer: 'Khẳng định ý kiến cá nhân (muốn / không muốn) và giải thích lí do hợp lí, thuyết phục.',
                        guidance: 'Em cần nêu rõ quan điểm của riêng mình trước, sau đó viết tiếp lời giải thích chân thành, hợp lí thành câu văn trọn vẹn.',
                        solution: 'Gợi ý trả lời tham khảo:<br>Em rất muốn được cảm nhận khúc ca rừng xanh. Em muốn lắng nghe tiếng chim hót, tiếng suối chảy và tiếng lá reo để cảm nhận vẻ đẹp của thiên nhiên và có ý thức bảo vệ rừng.<br>Chúc mừng em!'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Luyện từ & câu (30đ)',
                title: 'Phần II: Luyện từ và câu (30 điểm — Đề chính thức Sở GD&ĐT TP.HCM 2026–2027)',
                subtitle: 'Thực hiện các câu hỏi về từ đồng nghĩa, từ gợi tả, từ đa nghĩa và dấu gạch ngang từ Câu 8 đến Câu 11.',
                exercises: [
                    {
                        id: 8,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Từ đồng nghĩa',
                        prompt: 'Từ nào dưới đây đồng nghĩa với từ “khe khẽ”?',
                        options: [
                            { key: 'A', text: 'xôn xao' },
                            { key: 'B', text: 'rì rào' },
                            { key: 'C', text: 'nhè nhẹ' },
                            { key: 'D', text: 'vi vu' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (nhè nhẹ)',
                        guidance: 'Em hãy chọn từ cùng gợi tả mức độ nhỏ, êm dịu chứ không chọn các từ mô phỏng kiểu âm thanh khác nhau.',
                        solution: 'Đáp án đúng là C.<br>"Khe khẽ" và "nhè nhẹ" đều gợi mức độ nhẹ, nhỏ; trong bài thơ, chúng diễn tả âm thanh êm dịu.<br>Rất chính xác!'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 5,
                        tag: 'Tìm từ gợi tả trong bài thơ',
                        passage: READING_PASSAGE,
                        prompt: 'Tìm một từ trong bài thơ “Khúc ca rừng xanh”:',
                        items: [
                            { label: 'a) Gợi tả chiều cao:', blank: 0 },
                            { label: 'b) Gợi tả chiều sâu hoặc xa:', blank: 1 }
                        ],
                        blanks: [
                            { answer: 'lồng lộng', accepted: ['lồng lộng', 'cao lồng lộng'], placeholder: 'Tìm từ ở khổ 3...' },
                            { answer: 'thăm thẳm', accepted: ['thăm thẳm'], placeholder: 'Tìm từ ở khổ 4...' }
                        ],
                        displayAnswer: 'Chiều cao: lồng lộng ; Chiều sâu hoặc xa: thăm thẳm',
                        guidance: 'Em hãy đọc kĩ khổ thơ thứ 3 để tìm từ gợi không gian cao rộng và khổ thơ thứ 4 để tìm từ gợi khoảng không rất sâu hoặc rất xa.',
                        solution: '• Gợi tả chiều cao: lồng lộng (chấp nhận: cao lồng lộng).<br>• Gợi tả chiều sâu hoặc xa: thăm thẳm.<br>Tuyệt vời!'
                    },
                    {
                        id: 10,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Nghĩa gốc & Đặt câu nghĩa chuyển',
                        prompt: 'Ở khổ thơ đầu tiên (“Lá rung lên khúc nhạc / Nghe xôn xao, xôn xao”), từ “lá” được dùng với nghĩa gốc hay nghĩa chuyển? Đặt một câu có từ “lá” được dùng với nghĩa chuyển.',
                        items: [
                            { label: 'a) Ở khổ thơ đầu tiên, từ “lá” được dùng với:', blank: 0 },
                            { label: 'b) Đặt một câu hoàn chỉnh có từ “lá” được dùng với nghĩa chuyển:', blank: 1, fullWidth: true }
                        ],
                        blanks: [
                            {
                                answer: 'nghĩa gốc',
                                accepted: ['nghĩa gốc', 'nghia goc', 'gốc', 'goc', 'dùng với nghĩa gốc', 'được dùng với nghĩa gốc'],
                                placeholder: 'nghĩa gốc / nghĩa chuyển'
                            },
                            {
                                answer: 'Lá cờ đỏ sao vàng tung bay trong gió.',
                                inputType: 'sentence',
                                placeholder: 'Tự đặt 1 câu hoàn chỉnh có từ "lá" mang nghĩa chuyển...',
                                sentenceRule: {
                                    minWords: 5,
                                    anyKeywords: ['lá cờ', 'lá thư', 'lá đơn', 'lá phiếu', 'lá bài', 'lá phổi', 'lá gan', 'lá lách', 'lá chắn', 'lá tôn', 'lá đồng', 'lá nhôm', 'lá thép', 'lá buồm', 'lá thuyền', 'lá thiếp', 'lá thiệp', 'lá cửa', 'lá sách', 'lá mạ']
                                }
                            }
                        ],
                        displayAnswer: 'a) Nghĩa gốc ; b) Ví dụ: Lá cờ đỏ sao vàng tung bay trên sân trường.',
                        guidance: 'a) Xét xem từ "lá" ở khổ thơ đầu có chỉ bộ phận quen thuộc của cây cối hay không.<br>b) Khi đặt câu theo nghĩa chuyển, em hãy dùng từ "lá" để chỉ những vật mỏng, rộng có hình dáng gợi liên tưởng đến lá cây (viết thành câu hoàn chỉnh ít nhất 5 tiếng).',
                        solution: 'a) Từ "lá" ở khổ thơ đầu tiên được dùng với nghĩa gốc (chỉ bộ phận của cây).<br>b) Ví dụ câu có từ "lá" mang nghĩa chuyển: "Lá cờ đỏ sao vàng tung bay trên sân trường." hoặc "Sớm nay, bà nhận được một lá thư từ đảo."<br>Chúc mừng em!'
                    },
                    {
                        id: 11,
                        type: 'open_text',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Đặt câu có dấu gạch ngang chú thích',
                        prompt: 'Đặt câu giới thiệu bài thơ hoặc một sự vật trong bài thơ “Khúc ca rừng xanh”, trong câu có sử dụng dấu gạch ngang để đánh dấu bộ phận chú thích, giải thích.',
                        placeholder: 'Gợi ý cách gõ dấu gạch ngang: Chủ ngữ - bộ phận chú thích - vị ngữ...',
                        rows: 3,
                        criteria: [
                            {
                                points: 5,
                                minWords: 7,
                                anyKeywords: ['khúc ca rừng xanh', 'bài thơ', 'phạm anh xuân', 'khu rừng', 'rừng xanh', 'lá', 'chiếc lá', 'suối', 'dòng suối', 'con suối', 'cỏ', 'chim', 'thông', 'rừng thông', 'ngựa', 'nai'],
                                hint: '• Câu cần viết đủ ý, đúng ngữ pháp (tối thiểu 7 tiếng) và giới thiệu về bài thơ "Khúc ca rừng xanh" hoặc một sự vật có trong bài thơ.'
                            },
                            {
                                points: 5,
                                requireAppositiveDash: true,
                                hint: '• Trong câu cần sử dụng dấu gạch ngang (có khoảng trắng hai bên, ví dụ: " - " hoặc " – ") để đánh dấu bộ phận chú thích, giải thích.'
                            }
                        ],
                        displayAnswer: 'Ví dụ: “Khúc ca rừng xanh” – bài thơ của nhà thơ Phạm Anh Xuân – thật vui tươi, sinh động.',
                        guidance: 'Em hãy viết một câu giới thiệu bài thơ hoặc một sự vật trong bài thơ, sau đó chèn thêm bộ phận giải thích ngắn đặt giữa dấu gạch ngang (có khoảng trắng hai bên).',
                        solution: 'Gợi ý câu tham khảo:<br>“Khúc ca rừng xanh” – bài thơ của nhà thơ Phạm Anh Xuân – thật vui tươi, sinh động.<br>Hoặc: Những chiếc lá – cư dân của khu rừng – đóng góp vào khúc ca rừng xanh những nốt nhạc xôn xao, náo nức.<br>Xuất sắc!'
                    }
                ]
            },
            {
                id: 3,
                shortTitle: 'Phần III: Kiểm tra Viết (20đ)',
                title: 'Phần III: Bài kiểm tra Viết — Biểu cảm & Tả cảnh thiên nhiên (20 điểm)',
                subtitle: 'Củng cố bố cục và tiêu chí 2 đề Tập làm văn trong Hướng dẫn chấm của Sở GD&ĐT TP.HCM (Câu 12–13).',
                exercises: [
                    {
                        id: 12,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Đề Viết 1 — Đoạn văn cảm xúc về bài thơ',
                        prompt: 'Hoàn thành sơ đồ 4 bước viết đoạn văn thể hiện tình cảm, cảm xúc về bài thơ “Khúc ca rừng xanh” (theo Hướng dẫn chấm của Sở GD&ĐT TP.HCM):',
                        wordBank: ['Tên bài thơ, ấn tượng chung', 'Từ ngữ, hình ảnh yêu thích', 'Cảm xúc cụ thể, chân thật', 'Khẳng định cái hay, cái đẹp'],
                        blanks: [
                            { stepLabel: '1. Mở đầu', answer: 'Tên bài thơ, ấn tượng chung', accepted: ['Tên bài thơ, ấn tượng chung'], placeholder: 'Mở đầu...' },
                            { stepLabel: '2. Triển khai (Ý 1)', answer: 'Từ ngữ, hình ảnh yêu thích', accepted: ['Từ ngữ, hình ảnh yêu thích'], placeholder: 'Triển khai 1...' },
                            { stepLabel: '3. Triển khai (Ý 2)', answer: 'Cảm xúc cụ thể, chân thật', accepted: ['Cảm xúc cụ thể, chân thật'], placeholder: 'Triển khai 2...' },
                            { stepLabel: '4. Kết thúc', answer: 'Khẳng định cái hay, cái đẹp', accepted: ['Khẳng định cái hay, cái đẹp'], placeholder: 'Kết thúc...' }
                        ],
                        displayAnswer: 'Tên bài thơ, ấn tượng chung → Từ ngữ, hình ảnh yêu thích → Cảm xúc cụ thể, chân thật → Khẳng định cái hay, cái đẹp',
                        guidance: 'Em sắp xếp các bước theo đúng bố cục đoạn văn biểu cảm: Mở đầu giới thiệu → Triển khai nêu chi tiết và cảm xúc → Kết thúc khẳng định giá trị bài thơ.',
                        solution: 'Bố cục chuẩn gồm 4 bước:<br>Tên bài thơ, ấn tượng chung → Từ ngữ, hình ảnh yêu thích → Cảm xúc cụ thể, chân thật → Khẳng định cái hay, cái đẹp.<br>Rất tốt!'
                    },
                    {
                        id: 13,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Đề Viết 2 — Văn tả cảnh đẹp thiên nhiên',
                        prompt: 'Với đề bài: “Viết bài văn tả một cảnh đẹp thiên nhiên (cánh rừng, dòng sông, núi đồi, bãi biển,...) mà em thích”, bài viết cần đáp ứng những tiêu chí nào dưới đây để đạt điểm cao nhất?',
                        options: [
                            { key: 'A', text: 'Đủ 3 phần mở bài, thân bài, kết bài; thân bài tả đặc điểm nổi bật theo thời gian, tả từng phần của cảnh hoặc phối hợp cả hai cách.' },
                            { key: 'B', text: 'Dùng từ ngữ gợi tả chính xác, câu văn liên kết chặt chẽ và biết sử dụng hình ảnh so sánh, nhân hóa phù hợp.' },
                            { key: 'C', text: 'Chỉ liệt kê tên các sự vật rời rạc, không chia đoạn và không nêu nhận xét hay cảm nghĩ về cảnh đẹp đã chọn.' },
                            { key: 'D', text: 'Chữ viết rõ ràng, đúng chính tả, trình bày sạch đẹp và thể hiện được góc nhìn, cảm nhận riêng sâu sắc về cảnh thiên nhiên.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Em hãy đối chiếu với cả 4 nhóm tiêu chí chấm bài văn tả cảnh đẹp: bố cục nội dung, kĩ năng dùng từ đặt câu, hình thức trình bày và tính sáng tạo.',
                        solution: 'Đáp án đúng là A, B và D.<br>Một bài văn tả cảnh đẹp đạt điểm cao cần có bố cục 3 phần hợp lí, dùng từ gợi tả kết hợp so sánh, nhân hóa, trình bày sạch đẹp và có cảm nhận riêng sâu sắc.<br>Chúc mừng em đã hoàn thành trọn vẹn Đề 4!'
                    }
                ]
            }
        ]
    });
})();
