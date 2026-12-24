/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 - Môn Tiếng Anh - Đề 4
 * Nguồn: Đề thi Cuối kì 1 Tiếng Anh lớp 5 năm 2026–2027 (Đề 1 - Global Success)
 * Cấu trúc: A. Word Stress (10đ) + B. Listening (30đ) + C. Reading (25đ) + D. Writing (35đ) = 100 điểm.
 */
(function () {
    'use strict';

    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('tienganh', 'de4', {
        title: 'Đề 4',
        shortTitle: 'Đề 4',
        subtitle: 'Đề kiểm tra cuối HK1 Tiếng Anh 5 Global Success (2026 – 2027): Word Stress, Listening (Audio), Reading & Writing',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Part A: Word Stress (10đ)',
                title: 'A. WORD STRESS (10 điểm)',
                subtitle: 'Choose the word that has a different stress pattern from the others.',
                exercises: [
                    {
                        id: 1, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Word Stress',
                        passage: '0. Example: A. dentist   B. farmer   C. Japan (✓)   D. driver',
                        prompt: '1. Choose the word that has a different stress pattern from the others.',
                        options: [
                            { key: 'A', text: 'pencil' },
                            { key: 'B', text: 'guitar' },
                            { key: 'C', text: 'teacher' },
                            { key: 'D', text: 'doctor' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Đọc to từng từ để lắng nghe âm tiết được nhấn mạnh. Lưu ý danh từ 2 âm tiết thông thường và từ mượn có trọng âm rơi khác nhau.',
                        solution: 'Đáp án đúng là B (guitar).<br>pencil /ˈpensl/, teacher /ˈtiːtʃə(r)/, doctor /ˈdɒktə(r)/ nhấn âm tiết thứ 1; riêng guitar /ɡɪˈtɑː(r)/ nhấn âm tiết thứ 2.'
                    },
                    {
                        id: 2, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Word Stress',
                        prompt: '2. Choose the word that has a different stress pattern from the others.',
                        options: [
                            { key: 'A', text: 'hobby' },
                            { key: 'B', text: 'garden' },
                            { key: 'C', text: 'today' },
                            { key: 'D', text: 'window' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Chú ý những từ bắt đầu bằng tiền tố như to-, be-, a- thường có trọng âm rơi vào âm tiết khác với các danh từ 2 âm tiết còn lại.',
                        solution: 'Đáp án đúng là C (today).<br>hobby /ˈhɒbi/, garden /ˈɡɑːdn/, window /ˈwɪndəʊ/ nhấn âm tiết thứ 1; riêng today /təˈdeɪ/ nhấn âm tiết thứ 2.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Part B: Listening (30đ)',
                title: 'B. LISTENING (30 điểm)',
                subtitle: 'Listen to the recordings and complete Task 1 and Task 2.',
                exercises: [
                    {
                        id: 3, type: 'fill_blanks', layoutMode: 'list', listCols: 2, points: 10, level: 'Mức 2', tag: 'Listening Task 1',
                        audioSrc: './assets/ontaphk1/ta-de4-listen1.mp3',
                        audioLabel: 'Bài nghe Task 1:',
                        imageSrc: './assets/ontaphk1/ta-de4-rooms.png',
                        imageAlt: 'Five school room pictures labeled A, B, C, D, E',
                        passage: 'Example: Number 0 → Picture B (art room)',
                        prompt: 'Task 1. Listen and number the pictures. There is one example. Write the correct picture letter (A, C, D or E) for Number 1 to Number 4.',
                        items: [
                            { label: 'Number 1 — Picture:', blank: 0 },
                            { label: 'Number 2 — Picture:', blank: 1 },
                            { label: 'Number 3 — Picture:', blank: 2 },
                            { label: 'Number 4 — Picture:', blank: 3 }
                        ],
                        blanks: [
                            { placeholder: 'A, C, D or E', answer: 'A', accepted: ['A', 'library', 'A. library'] },
                            { placeholder: 'A, C, D or E', answer: 'D', accepted: ['D', 'music room', 'D. music room'] },
                            { placeholder: 'A, C, D or E', answer: 'E', accepted: ['E', 'computer room', 'E. computer room'] },
                            { placeholder: 'A, C, D or E', answer: 'C', accepted: ['C', 'gym', 'C. gym'] }
                        ],
                        displayAnswer: '1: A, 2: D, 3: E, 4: C',
                        guidance: 'Bấm nghe kỹ tên từng phòng học theo thứ tự Number 1 đến Number 4, sau đó đối chiếu với các bức tranh A, C, D, E.',
                        solution: '1. A (library — thư viện).<br>2. D (music room — phòng âm nhạc).<br>3. E (computer room — phòng máy tính).<br>4. C (gym — phòng thể chất).'
                    },
                    {
                        id: 4, type: 'mcq', points: 5, level: 'Mức 1', tag: 'Listening Task 2',
                        audioSrc: './assets/ontaphk1/ta-de4-listen2.mp3',
                        audioLabel: 'Bài nghe Task 2:',
                        passage: 'Task 2. Listen and choose the correct answer A, B, C or D.\n0. Example: What would Nick like to be in the future? → C. a dentist',
                        prompt: "1. What's Lisa's address?",
                        options: [
                            { key: 'A', text: '15 Green Street' },
                            { key: 'B', text: '50 Green Street' },
                            { key: 'C', text: '15 Green Road' },
                            { key: 'D', text: '50 Green Road' }
                        ],
                        answer: 'B', displayAnswer: 'B',
                        guidance: 'Chú ý nghe kỹ trọng âm để phân biệt số mười lăm (-teen) và năm mươi (-ty), cũng như từ Street hay Road.',
                        solution: 'Đáp án đúng là B (50 Green Street).<br>Lisa nói: “I live in a flat at fifty Green Street.”'
                    },
                    {
                        id: 5, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Listening Task 2',
                        audioSrc: './assets/ontaphk1/ta-de4-listen2.mp3',
                        audioLabel: 'Bài nghe Task 2:',
                        prompt: '2. Whose glue stick is it?',
                        options: [
                            { key: 'A', text: "Anna's" },
                            { key: 'B', text: "Mary's" },
                            { key: 'C', text: "Tom's" },
                            { key: 'D', text: "Ben's" }
                        ],
                        answer: 'D', displayAnswer: 'D',
                        guidance: 'Nghe kỹ xem ai nói không phải đồ của mình và tên bạn được nhắc đến cuối cùng.',
                        solution: 'Đáp án đúng là D (Ben\'s).<br>Tom phủ nhận không phải của mình hay Anna, còn Lisa nói: “I think it\'s Ben\'s.”'
                    },
                    {
                        id: 6, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Listening Task 2',
                        audioSrc: './assets/ontaphk1/ta-de4-listen2.mp3',
                        audioLabel: 'Bài nghe Task 2:',
                        prompt: '3. Where was Mary last weekend?',
                        options: [
                            { key: 'A', text: 'theatre' },
                            { key: 'B', text: 'funfair' },
                            { key: 'C', text: 'aquarium' },
                            { key: 'D', text: 'campsite' }
                        ],
                        answer: 'A', displayAnswer: 'A',
                        guidance: 'Cẩn thận bẫy câu hỏi Yes/No — hãy nghe câu Mary khẳng định nơi bạn ấy thực sự đến cùng bố mẹ.',
                        solution: 'Đáp án đúng là A (theatre).<br>Mary trả lời: “No, I wasn\'t. I was at the theatre with my parents.”'
                    },
                    {
                        id: 7, type: 'mcq', points: 5, level: 'Mức 2', tag: 'Listening Task 2',
                        audioSrc: './assets/ontaphk1/ta-de4-listen2.mp3',
                        audioLabel: 'Bài nghe Task 2:',
                        prompt: '4. What does Tom like doing in his free time?',
                        options: [
                            { key: 'A', text: 'surfing the Internet' },
                            { key: 'B', text: 'watching cartoons' },
                            { key: 'C', text: 'playing badminton' },
                            { key: 'D', text: 'playing table tennis' }
                        ],
                        answer: 'C', displayAnswer: 'C',
                        guidance: 'Nghe kỹ hoạt động Tom thực sự thích chơi cùng chị/em gái của mình sau cụm “Not really”.',
                        solution: 'Đáp án đúng là C (playing badminton).<br>Tom nói: “Not really. I like playing badminton with my sister.”'
                    }
                ]
            },
            {
                id: 3,
                shortTitle: 'Part C: Reading (25đ)',
                title: 'C. READING (25 điểm)',
                subtitle: 'Read the dialogue and passage carefully to complete Task 1 and Task 2.',
                exercises: [
                    {
                        id: 8, type: 'fill_blanks', layoutMode: 'list', points: 10, level: 'Mức 2', tag: 'Reading Task 1',
                        passage: 'F. Hi, Linda. What do you usually do in your free time? → 0 (Example)',
                        prompt: 'Task 1. Read and put the sentences in the correct order. Write 1–5 in the boxes.',
                        items: [
                            { label: 'A. Great! See you on Sunday.', blank: 0 },
                            { label: 'B. Would you like to play badminton with me on Sunday?', blank: 1 },
                            { label: 'C. Yes, I would. Thank you!', blank: 2 },
                            { label: 'D. I usually read stories and play badminton.', blank: 3 },
                            { label: 'E. Really? I like playing badminton, too.', blank: 4 }
                        ],
                        blanks: [
                            { inputType: 'number', placeholder: '1–5', answer: 5 },
                            { inputType: 'number', placeholder: '1–5', answer: 3 },
                            { inputType: 'number', placeholder: '1–5', answer: 4 },
                            { inputType: 'number', placeholder: '1–5', answer: 1 },
                            { inputType: 'number', placeholder: '1–5', answer: 2 }
                        ],
                        displayAnswer: 'D-1, E-2, B-3, C-4, A-5',
                        guidance: 'Bắt đầu bằng câu trả lời trực tiếp cho câu hỏi mở đầu F, sau đó nối tiếp các cặp phản hồi sở thích, lời mời, đồng ý và tạm biệt.',
                        solution: 'Thứ tự đúng là: F (0) → D (1) → E (2) → B (3) → C (4) → A (5).'
                    },
                    {
                        id: 9, type: 'fill_blanks', layoutMode: 'list', points: 15, level: 'Mức 2', tag: 'Reading Task 2',
                        imageSrc: './assets/ontaphk1/ta-de4-camp.png',
                        imageAlt: 'Class 5A students planting trees and dancing around a campfire',
                        passage: 'Class 5A went to a campsite last Saturday with their teacher, Ms Brown. They were there all day. In the morning, they planted trees in the garden and walked around the lake. Lucy and Ben were very happy because they like outdoor activities. In the afternoon, they danced around the campfire and sang songs. They all thought the trip was great, and Ms Brown would like to take them there again.\n0. Example — Place: the campsite',
                        prompt: 'Task 2. Read and write ONE word from the text in each gap.',
                        items: [
                            { label: '1. Day: last ...', blank: 0 },
                            { label: '2. Teacher: Ms ...', blank: 1 },
                            { label: '3. In the morning, they planted ... in the garden.', blank: 2 },
                            { label: '4. They also walked around the ...', blank: 3 },
                            { label: '5. In the afternoon, they danced around the ...', blank: 4 }
                        ],
                        blanks: [
                            { placeholder: 'ONE word', answer: 'Saturday', accepted: ['Saturday'] },
                            { placeholder: 'ONE word', answer: 'Brown', accepted: ['Brown'] },
                            { placeholder: 'ONE word', answer: 'trees', accepted: ['trees'] },
                            { placeholder: 'ONE word', answer: 'lake', accepted: ['lake'] },
                            { placeholder: 'ONE word', answer: 'campfire', accepted: ['campfire'] }
                        ],
                        displayAnswer: '1. Saturday | 2. Brown | 3. trees | 4. lake | 5. campfire',
                        guidance: 'Đọc lướt đoạn văn tìm đúng câu chứa từ khóa “last”, “Ms”, “planted”, “walked around” và “danced around”, mỗi chỗ chỉ điền ĐÚNG 1 từ.',
                        solution: '1. Saturday.<br>2. Brown.<br>3. trees.<br>4. lake.<br>5. campfire.'
                    }
                ]
            },
            {
                id: 4,
                shortTitle: 'Part D: Writing (35đ)',
                title: 'D. WRITING (35 điểm)',
                subtitle: 'Look at the pictures, join sentences with "because", and write about Ben.',
                exercises: [
                    {
                        id: 10, type: 'fill_blanks', layoutMode: 'list', points: 15, level: 'Mức 3', tag: 'Writing Task 1',
                        imageSrc: './assets/ontaphk1/ta-de4-writing.png',
                        imageAlt: 'Numbered pictures 0 funfair, 1 table tennis, 2 doctor dream, 3 chess',
                        passage: '0. Where was Lucy last Sunday?\n→ She was at the funfair.',
                        prompt: 'Task 1. Look at the pictures and answer the questions.',
                        items: [
                            { label: '1. What does Tom usually do in his free time?', blank: 0, fullWidth: true },
                            { label: '2. What would Mary like to be?', blank: 1, fullWidth: true },
                            { label: '3. What did the children do yesterday?', blank: 2, fullWidth: true }
                        ],
                        blanks: [
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence...',
                                accepted: [
                                    'He usually plays table tennis in his free time',
                                    'He usually plays table tennis',
                                    'Tom usually plays table tennis in his free time',
                                    'Tom usually plays table tennis',
                                    'He plays table tennis in his free time',
                                    'He plays table tennis'
                                ],
                                sentenceRule: { minWords: 4, allKeywords: ['plays', 'table tennis'] }
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence...',
                                accepted: [
                                    'She would like to be a doctor',
                                    "She'd like to be a doctor",
                                    'Mary would like to be a doctor',
                                    'She would like to be a doctor in the future'
                                ],
                                sentenceRule: { minWords: 5, allKeywords: ['like to be', 'a doctor'] }
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence...',
                                accepted: [
                                    'They played chess yesterday',
                                    'They played chess',
                                    'The children played chess yesterday',
                                    'The children played chess'
                                ],
                                sentenceRule: { minWords: 3, allKeywords: ['played', 'chess'] }
                            }
                        ],
                        displayAnswer: '1. He usually plays table tennis in his free time. | 2. She would like to be a doctor. | 3. They played chess yesterday.',
                        guidance: 'Chú ý chia đúng thì động từ ở từng câu (câu 1 thì hiện tại đơn với chủ ngữ ngôi thứ ba số ít, câu 2 dùng mẫu câu nghề nghiệp tương lai, câu 3 thì quá khứ đơn).',
                        solution: '1. He usually plays table tennis in his free time.<br>2. She would like to be a doctor.<br>3. They played chess yesterday.'
                    },
                    {
                        id: 11, type: 'fill_blanks', layoutMode: 'list', points: 10, level: 'Mức 2', tag: 'Writing Task 2',
                        passage: "0. I like maths. It's useful.\n→ I like maths because it's useful.",
                        prompt: 'Task 2. Join the two sentences with "because". Complete the sentences.',
                        items: [
                            { label: "1. We like singing. It's fun. → We like singing ...", blank: 0, fullWidth: true },
                            { label: '2. Tom would like to be a dentist. He would like to help people. → Tom would like to be a dentist ...', blank: 1, fullWidth: true },
                            { label: "3. She likes solving maths problems. It's interesting. → She likes solving maths problems ...", blank: 2, fullWidth: true }
                        ],
                        blanks: [
                            {
                                inputType: 'sentence',
                                placeholder: 'Complete with because...',
                                accepted: [
                                    "because it's fun",
                                    'because it is fun',
                                    "We like singing because it's fun",
                                    'We like singing because it is fun'
                                ]
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Complete with because...',
                                accepted: [
                                    'because he would like to help people',
                                    "because he'd like to help people",
                                    'Tom would like to be a dentist because he would like to help people',
                                    "Tom would like to be a dentist because he'd like to help people"
                                ]
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Complete with because...',
                                accepted: [
                                    "because it's interesting",
                                    'because it is interesting',
                                    "She likes solving maths problems because it's interesting",
                                    'She likes solving maths problems because it is interesting'
                                ]
                            }
                        ],
                        displayAnswer: "1. because it's fun | 2. because he would like to help people | 3. because it's interesting",
                        guidance: 'Dùng từ nối chỉ lí do đặt trước mệnh đề thứ hai và viết thường chữ cái đầu của mệnh đề sau.',
                        solution: "1. We like singing because it's fun.<br>2. Tom would like to be a dentist because he would like to help people.<br>3. She likes solving maths problems because it's interesting."
                    },
                    {
                        id: 12, type: 'fill_blanks', layoutMode: 'list', points: 10, level: 'Mức 3', tag: 'Writing Task 3',
                        tableHtml: '<table class="w-full text-sm text-left border-collapse"><tbody><tr class="border-b border-slate-200"><th class="px-4 py-2.5 bg-slate-50 font-black text-slate-700 w-1/3">Name</th><td class="px-4 py-2.5 font-bold text-slate-800">Ben</td></tr><tr class="border-b border-slate-200"><th class="px-4 py-2.5 bg-slate-50 font-black text-slate-700">Nationality</th><td class="px-4 py-2.5 font-bold text-slate-800">British</td></tr><tr class="border-b border-slate-200"><th class="px-4 py-2.5 bg-slate-50 font-black text-slate-700">Address</th><td class="px-4 py-2.5 font-bold text-slate-800">18 Park Street</td></tr><tr class="border-b border-slate-200"><th class="px-4 py-2.5 bg-slate-50 font-black text-slate-700">Free time</th><td class="px-4 py-2.5 font-bold text-slate-800">surf the Internet</td></tr><tr><th class="px-4 py-2.5 bg-slate-50 font-black text-slate-700">Job</th><td class="px-4 py-2.5 font-bold text-slate-800">firefighter (help people)</td></tr></tbody></table>',
                        passage: '0. (name) → His name is Ben.',
                        prompt: 'Task 3. Read the card and write about Ben.',
                        items: [
                            { label: '1. (nationality)', blank: 0, fullWidth: true },
                            { label: '2. (address)', blank: 1, fullWidth: true },
                            { label: '3. (free time)', blank: 2, fullWidth: true },
                            { label: '4. (future job)', blank: 3, fullWidth: true }
                        ],
                        blanks: [
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence about nationality...',
                                accepted: ['He is British', "He's British", 'Ben is British']
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence about address...',
                                accepted: [
                                    'He lives at 18 Park Street',
                                    'Ben lives at 18 Park Street',
                                    'His address is 18 Park Street',
                                    'He lives in a house at 18 Park Street',
                                    'He lives in a flat at 18 Park Street'
                                ],
                                sentenceRule: { minWords: 5, allKeywords: ['18 park street'], anyKeywords: ['lives', 'address'] }
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence about free time...',
                                accepted: [
                                    'In his free time, he surfs the Internet',
                                    'He surfs the Internet in his free time',
                                    'He usually surfs the Internet in his free time',
                                    'In his free time, he usually surfs the Internet',
                                    'He likes surfing the Internet in his free time',
                                    'In his free time, he likes surfing the Internet'
                                ],
                                sentenceRule: { minWords: 5, allKeywords: ['internet'], anyKeywords: ['surfs', 'surfing'] }
                            },
                            {
                                inputType: 'sentence',
                                placeholder: 'Write a full sentence about future job...',
                                accepted: [
                                    'He would like to be a firefighter because he would like to help people',
                                    "He'd like to be a firefighter because he'd like to help people",
                                    "He'd like to be a firefighter because he would like to help people",
                                    'He would like to be a firefighter',
                                    "He'd like to be a firefighter"
                                ],
                                sentenceRule: { minWords: 6, allKeywords: ['like to be', 'a firefighter'] }
                            }
                        ],
                        displayAnswer: '1. He is British. | 2. He lives at 18 Park Street. | 3. In his free time, he surfs the Internet. | 4. He would like to be a firefighter because he would like to help people.',
                        guidance: 'Dùng đại từ “He” cho Ben, chú ý thêm đuôi -s cho động từ ở thì hiện tại đơn và viết đúng giới từ đi kèm số nhà.',
                        solution: '1. He is British.<br>2. He lives at 18 Park Street.<br>3. In his free time, he surfs the Internet.<br>4. He would like to be a firefighter because he would like to help people.'
                    }
                ]
            }
        ]
    });
})();
