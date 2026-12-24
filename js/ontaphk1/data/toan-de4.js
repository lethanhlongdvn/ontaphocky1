/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Toán học - Đề 4 (Đề chính thức Sở GD&ĐT TP. Hồ Chí Minh — Năm học 2026–2027)
 * Quy đổi từ thang 10,0 điểm sang thang 100 điểm: Phần I (30đ) + Phần II (70đ) = 100đ
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('toan', 'de4', {
        subjectId: 'toan',
        examId: 'de4',
        title: 'Đề 4',
        shortTitle: 'Đề 4',
        subtitle: 'Đề chính thức Cuối HK1 Sở GD&ĐT TP. Hồ Chí Minh (2026 – 2027): Trắc nghiệm (30đ) & Tự luận (70đ).',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm (30đ)',
                title: 'Phần I: Trắc nghiệm (30 điểm — Đề chính thức Sở GD&ĐT TP.HCM 2026–2027)',
                subtitle: 'Khoanh chọn đáp án đúng từ Câu 1 đến Câu 4 và chọn Đúng/Sai ở Câu 5.',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Phân số thập phân → Số thập phân',
                        prompt: 'Phân số 207/100 được viết dưới dạng số thập phân là:',
                        options: [
                            { key: 'A', text: '20,7' },
                            { key: 'B', text: '2,07' },
                            { key: 'C', text: '2,7' },
                            { key: 'D', text: '0,207' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (2,07)',
                        guidance: 'Mẫu số là 100 nên số thập phân tương ứng có hai chữ số ở phần thập phân. Em hãy đếm hai chữ số từ phải sang trái trên tử số để đặt dấu phẩy nhé.',
                        solution: 'Đáp án đúng là B.<br>Phân số 207/100 có mẫu số là 100 nên viết dưới dạng số thập phân có hai chữ số ở phần thập phân: 207/100 = 2,07.<br>Chúc mừng em đã làm đúng!'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'So sánh số thập phân',
                        prompt: 'Trong ngày hội thể thao, bốn bạn học sinh tham gia thi bật xa tại chỗ và đạt kết quả như sau. Bạn nào bật xa nhất?',
                        tableHtml: '<table class="w-full text-sm sm:text-base border-collapse"><thead><tr class="bg-blue-50 text-blue-900 border-b border-slate-200"><th class="px-3 sm:px-4 py-2.5 text-left font-black border-r border-slate-200">Học sinh</th><th class="px-3 sm:px-4 py-2.5 text-center font-black border-r border-slate-200">An</th><th class="px-3 sm:px-4 py-2.5 text-center font-black border-r border-slate-200">Bình</th><th class="px-3 sm:px-4 py-2.5 text-center font-black border-r border-slate-200">Chi</th><th class="px-3 sm:px-4 py-2.5 text-center font-black">Dũng</th></tr></thead><tbody><tr><td class="px-3 sm:px-4 py-2.5 font-extrabold text-slate-700 border-r border-slate-200">Cự li bật xa (m)</td><td class="px-3 sm:px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">1,52</td><td class="px-3 sm:px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">1,65</td><td class="px-3 sm:px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">1,6</td><td class="px-3 sm:px-4 py-2.5 text-center font-bold text-slate-800">1,57</td></tr></tbody></table>',
                        options: [
                            { key: 'A', text: 'Dũng' },
                            { key: 'B', text: 'Chi' },
                            { key: 'C', text: 'Bình' },
                            { key: 'D', text: 'An' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (Bình)',
                        guidance: 'Em hãy viết thêm chữ số 0 vào tận cùng bên phải phần thập phân để các số đo đều có hai chữ số ở phần thập phân, sau đó so sánh lần lượt từng hàng từ trái sang phải.',
                        solution: 'Đáp án đúng là C.<br>Viết 1,6 m = 1,60 m. So sánh các số đo cự li bật xa, ta có:<br>1,52 &lt; 1,57 &lt; 1,60 &lt; 1,65.<br>Bình bật xa nhất vì 1,65 m là số đo lớn nhất.<br>Chúc mừng em!'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Làm tròn số thập phân',
                        prompt: 'Làm tròn số thập phân 18,466 đến hàng phần trăm, ta được số nào?',
                        options: [
                            { key: 'A', text: '18,4' },
                            { key: 'B', text: '18,46' },
                            { key: 'C', text: '18,47' },
                            { key: 'D', text: '18,5' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (18,47)',
                        guidance: 'Khi làm tròn số thập phân đến hàng phần trăm, em hãy xét chữ số ở hàng phần nghìn ngay bên phải hàng phần trăm; nếu chữ số đó từ 5 trở lên thì tăng chữ số hàng phần trăm thêm 1 đơn vị và bỏ chữ số hàng phần nghìn.',
                        solution: 'Đáp án đúng là C.<br>Số 18,466 có chữ số 6 ở hàng phần nghìn (lớn hơn hoặc bằng 5) nên ta tăng chữ số hàng phần trăm từ 6 lên 7 và bỏ chữ số hàng phần nghìn, được 18,47.<br>Rất chính xác!'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đổi đơn vị đo diện tích',
                        prompt: '26 000 m² = ..... ha. Số thích hợp điền vào chỗ chấm là:',
                        options: [
                            { key: 'A', text: '260' },
                            { key: 'B', text: '26' },
                            { key: 'C', text: '0,26' },
                            { key: 'D', text: '2,6' }
                        ],
                        answer: 'D',
                        displayAnswer: 'D (2,6)',
                        guidance: 'Em hãy nhớ lại 1 ha bằng bao nhiêu mét vuông, rồi thực hiện phép chia tương ứng để đổi từ mét vuông sang héc-ta nhé.',
                        solution: 'Đáp án đúng là D.<br>Ta có: 1 ha = 10 000 m². Muốn đổi từ mét vuông sang héc-ta, ta chia số đo cho 10 000:<br>26 000 : 10 000 = 2,6.<br>Vậy 26 000 m² = 2,6 ha.<br>Tuyệt vời!'
                    },
                    {
                        id: 5,
                        type: 'truefalse',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Hình thang & Hàng của số thập phân',
                        prompt: 'Đúng ghi Đ, sai ghi S vào mỗi phát biểu dưới đây:',
                        svg: '<svg viewBox="0 0 320 155" class="w-full max-w-xs mx-auto" role="img" aria-label="Hình thang ABCD có đường cao AH"><polygon points="105,28 225,28 275,128 60,128" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/><line x1="105" y1="28" x2="105" y2="128" stroke="#059669" stroke-width="2.2" stroke-dasharray="6,4"/><polyline points="105,116 117,116 117,128" fill="none" stroke="#059669" stroke-width="2"/><text x="100" y="20" text-anchor="end" fill="#0f172a" font-size="14" font-weight="800">A</text><text x="230" y="20" text-anchor="start" fill="#0f172a" font-size="14" font-weight="800">B</text><text x="282" y="133" text-anchor="start" fill="#0f172a" font-size="14" font-weight="800">C</text><text x="52" y="133" text-anchor="end" fill="#0f172a" font-size="14" font-weight="800">D</text><text x="105" y="147" text-anchor="middle" fill="#047857" font-size="14" font-weight="800">H</text></svg>',
                        items: [
                            { key: 'a', text: 'Hai cạnh đáy của hình thang ABCD là AH và DC.', answer: 'S' },
                            { key: 'b', text: 'Số thập phân 45,08 có chữ số 8 ở hàng phần mười.', answer: 'S' }
                        ],
                        displayAnswer: 'a) S ; b) S',
                        guidance: 'a) Hai cạnh đáy của hình thang là hai cạnh đối diện song song với nhau, còn đoạn thẳng kẻ vuông góc từ đỉnh xuống đáy được gọi là đường gì?<br>b) Hãy kiểm tra thứ tự các hàng sau dấu phẩy: chữ số đứng ngay sau dấu phẩy là hàng phần mười, chữ số thứ hai sau dấu phẩy là hàng phần trăm.',
                        solution: 'a) Sai (S) — Hai cạnh đáy của hình thang ABCD là AB và DC vì hai cạnh này song song với nhau; AH là đường cao.<br>b) Sai (S) — Trong số thập phân 45,08, chữ số 0 ở hàng phần mười, chữ số 8 ở hàng phần trăm.<br>Chúc mừng em!'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Tự luận (70đ)',
                title: 'Phần II: Tự luận — Đặt tính, Hình học & Giải toán thực tế (70 điểm)',
                subtitle: 'Hoàn thành các bài tập tự luận từ Câu 6 đến Câu 10 theo đề Sở GD&ĐT TP.HCM.',
                exercises: [
                    {
                        id: 6,
                        type: 'number',
                        layout: 'word',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Đặt tính rồi tính',
                        prompt: 'Đặt tính ra nháp, rồi tính kết quả của phép tính: 6,3 × 2,5',
                        inputLabel: '6,3 × 2,5 =',
                        answer: 15.75,
                        displayAnswer: '15,75',
                        guidance: 'Em thực hiện nhân như nhân hai số tự nhiên (chú ý tích riêng thứ hai lùi sang trái một cột).<br>Sau đó đếm tổng số chữ số ở phần thập phân của cả hai thừa số để đặt dấu phẩy ở tích từ phải sang trái.',
                        solution: 'Ta đặt tính nhân: tích riêng thứ nhất là 315, tích riêng thứ hai là 126 (lùi sang trái một cột), cộng lại được 1 575.<br>Hai thừa số ban đầu có tất cả hai chữ số ở phần thập phân nên tích có hai chữ số ở phần thập phân.<br>Vậy 6,3 × 2,5 = 15,75.<br>Rất chính xác!'
                    },
                    {
                        id: 7,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Diện tích hình tam giác',
                        prompt: 'Viết phép tính để tính diện tích hình tam giác dưới đây và ghi kết quả kèm đơn vị đo:',
                        svg: '<svg viewBox="0 0 300 185" class="w-full max-w-xs mx-auto" role="img" aria-label="Hình tam giác có đáy 40 cm và chiều cao 30 cm"><defs><marker id="arr-up" viewBox="0 0 10 10" refX="5" refY="1" markerWidth="6" markerHeight="6" orient="auto"><path d="M 1 9 L 5 1 L 9 9 z" fill="#1e293b"/></marker><marker id="arr-dn" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="6" markerHeight="6" orient="auto"><path d="M 1 1 L 5 9 L 9 1 z" fill="#1e293b"/></marker></defs><polygon points="105,22 105,162 235,95" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/><line x1="88" y1="26" x2="88" y2="158" stroke="#1e293b" stroke-width="1.6" marker-start="url(#arr-up)" marker-end="url(#arr-dn)"/><text x="79" y="99" text-anchor="end" fill="#0f172a" font-size="14" font-weight="800">40 cm</text><line x1="105" y1="95" x2="235" y2="95" stroke="#059669" stroke-width="2.2" stroke-dasharray="6,4"/><polyline points="105,83 117,83 117,95" fill="none" stroke="#059669" stroke-width="2"/><text x="170" y="85" text-anchor="middle" fill="#047857" font-size="14" font-weight="800">30 cm</text></svg>',
                        segments: ['Diện tích hình tam giác là: 40 × ', { blank: 0 }, ' : ', { blank: 1 }, ' = ', { blank: 2 }, ' (', { blank: 3 }, ')'],
                        blanks: [
                            { answer: 30, inputType: 'number', placeholder: 'chiều cao' },
                            { answer: 2, inputType: 'number', placeholder: '?' },
                            { answer: 600, inputType: 'number', placeholder: 'kết quả' },
                            { answer: 'cm²', accepted: ['cm²', 'cm2', 'cm^2', 'xăng-ti-mét vuông', 'xang-ti-met vuong'], inputType: 'text', placeholder: 'đơn vị' }
                        ],
                        displayAnswer: '40 × 30 : 2 = 600 (cm²)',
                        guidance: 'Muốn tính diện tích hình tam giác, ta lấy độ dài đáy nhân với chiều cao tương ứng (cùng đơn vị đo) rồi chia cho mấy?<br>Đừng quên ghi đúng đơn vị đo diện tích (có thể gõ cm² hoặc cm2).',
                        solution: 'Hình tam giác có độ dài đáy là 40 cm, chiều cao tương ứng là 30 cm.<br>Diện tích hình tam giác là: 40 × 30 : 2 = 600 (cm²).<br>Đáp số: 600 cm². Chúc mừng em!'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 20,
                        tag: 'Tính bằng cách thuận tiện nhất',
                        passage: 'Một cửa hàng đóng gạo vào các túi, mỗi túi có 1,25 kg gạo. Đợt thứ nhất cửa hàng đóng được 24 túi, đợt thứ hai cửa hàng đóng được 16 túi.\nĐể tính tổng khối lượng gạo đã đóng trong cả hai đợt, Lan viết biểu thức sau:\n1,25 × .......... + 1,25 × ..........',
                        prompt: 'Em hãy hoàn thành biểu thức trên (theo thứ tự đợt thứ nhất rồi đến đợt thứ hai) và tính bằng cách thuận tiện nhất:',
                        items: [
                            { label: 'a) Điền số vào chỗ chấm thứ nhất (đợt 1): 1,25 ×', blank: 0 },
                            { label: 'b) Điền số vào chỗ chấm thứ hai (đợt 2): + 1,25 ×', blank: 1 },
                            { label: 'c) Đặt thừa số chung 1,25 ra ngoài, tổng hai số trong ngoặc bằng:', blank: 2 },
                            { label: 'd) Tổng khối lượng gạo đã đóng trong cả hai đợt là:', blank: 3, unit: 'kg' }
                        ],
                        blanks: [
                            { answer: 24, inputType: 'number', placeholder: '?' },
                            { answer: 16, inputType: 'number', placeholder: '?' },
                            { answer: 40, inputType: 'number', placeholder: '?' },
                            { answer: 50, inputType: 'number', placeholder: '?' }
                        ],
                        displayAnswer: '1,25 × 24 + 1,25 × 16 = 1,25 × (24 + 16) = 1,25 × 40 = 50 (kg)',
                        guidance: 'Bước 1: Điền số túi gạo của đợt thứ nhất và đợt thứ hai vào hai chỗ chấm.<br>Bước 2: Hai tích đều có thừa số chung là 1,25; em áp dụng tính chất một số nhân với một tổng để cộng tổng số túi trước rồi nhân với 1,25.',
                        solution: 'Biểu thức hoàn chỉnh: 1,25 × 24 + 1,25 × 16<br>= 1,25 × (24 + 16)<br>= 1,25 × 40<br>= 50 (kg).<br>Vậy tổng khối lượng gạo đã đóng trong cả hai đợt là 50 kg. Tuyệt vời!'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 20,
                        tag: 'Diện tích hình thang & Giải toán có dư',
                        passage: 'a) Một tấm bảng giới thiệu ngày hội “Sách trao tay” có dạng hình thang, đáy lớn dài 16 dm và có độ dài gấp đôi đáy bé. Chiều cao của tấm bảng là 6 dm. Tính diện tích tấm bảng.\n\nb) Nhà trường có 1 257 quyển sách để gửi tặng học sinh vùng khó khăn. Nhà trường đã chuẩn bị 30 thùng, mỗi thùng có thể chứa 40 quyển sách. Hỏi nhà trường cần chuẩn bị thêm ít nhất bao nhiêu thùng cùng loại để chứa hết số sách gửi tặng?',
                        prompt: 'Em hãy tính và điền kết quả cho từng bước của câu a và câu b dưới đây:',
                        items: [
                            { label: 'a1) Độ dài đáy bé của tấm bảng hình thang là:', blank: 0, unit: 'dm' },
                            { label: 'a2) Diện tích tấm bảng hình thang là:', blank: 1, unit: 'dm²' },
                            { label: 'b1) Sau khi xếp đầy 30 thùng đã có, số quyển sách còn lại là:', blank: 2, unit: 'quyển' },
                            { label: 'b2) Nhà trường cần chuẩn bị thêm ít nhất số thùng cùng loại là:', blank: 3, unit: 'thùng' }
                        ],
                        blanks: [
                            { answer: 8, inputType: 'number', placeholder: '?' },
                            { answer: 72, inputType: 'number', placeholder: '?' },
                            { answer: 57, inputType: 'number', placeholder: '?' },
                            { answer: 2, inputType: 'number', placeholder: '?' }
                        ],
                        displayAnswer: 'a) Đáy bé: 8 dm, Diện tích: 72 dm² ; b) Còn lại: 57 quyển, Cần thêm ít nhất: 2 thùng',
                        guidance: 'a) Đáy lớn gấp đôi đáy bé nên em tìm đáy bé trước, sau đó lấy tổng độ dài hai đáy nhân với chiều cao rồi chia cho 2.<br>b) Tính số sách mà 30 thùng chứa được để tìm số sách còn dư; lấy số sách còn lại chia cho sức chứa 1 thùng và lưu ý số sách lẻ dư ra vẫn cần thêm 1 thùng nữa để đựng hết.',
                        solution: 'a) Độ dài đáy bé là: 16 : 2 = 8 (dm).<br>Diện tích tấm bảng hình thang là: (16 + 8) × 6 : 2 = 72 (dm²).<br>b) Số quyển sách 30 thùng chứa được là: 40 × 30 = 1 200 (quyển).<br>Số quyển sách còn lại là: 1 257 − 1 200 = 57 (quyển).<br>Ta có: 57 : 40 = 1 (dư 17), nên cần 1 thùng chứa 40 quyển và thêm 1 thùng nữa chứa 17 quyển còn lại.<br>Vậy nhà trường cần chuẩn bị thêm ít nhất 2 thùng. Xuất sắc!'
                    },
                    {
                        id: 10,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Diện tích hình tròn & Tư duy lập luận',
                        passage: '• Phương án 1: Hai bồn hoa hình tròn, mỗi bồn có bán kính 2 m.\n• Phương án 2: Một bồn hoa hình tròn có bán kính 4 m.\nMai cho rằng tổng diện tích hai bồn hoa ở phương án 1 bằng diện tích bồn hoa ở phương án 2 vì tổng độ dài bán kính của hai bồn hoa ở phương án 1 bằng độ dài bán kính của bồn hoa ở phương án 2.',
                        prompt: 'Em có đồng ý với ý kiến của Mai không? Phương án nào chiếm ít diện tích sân trường hơn? Hãy hoàn thành các bước tính (lấy π = 3,14) và kết luận:',
                        svg: '<svg viewBox="0 0 420 195" class="w-full max-w-md mx-auto" role="img" aria-label="Hai phương án làm bồn hoa hình tròn"><rect x="12" y="12" width="190" height="170" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="24" y="34" fill="#0f172a" font-size="14" font-weight="900">1</text><circle cx="66" cy="100" r="36" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/><circle cx="66" cy="100" r="2.8" fill="#065f46"/><line x1="66" y1="100" x2="102" y2="100" stroke="#2563eb" stroke-width="2"/><polygon points="102,100 95,96 95,104" fill="#2563eb"/><text x="83" y="93" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">2 m</text><circle cx="48" cy="84" r="3" fill="#f59e0b"/><circle cx="62" cy="75" r="3" fill="#f59e0b"/><circle cx="46" cy="108" r="3" fill="#f59e0b"/><circle cx="64" cy="122" r="3" fill="#f59e0b"/><circle cx="84" cy="117" r="3" fill="#f59e0b"/><circle cx="150" cy="100" r="36" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/><circle cx="150" cy="100" r="2.8" fill="#065f46"/><line x1="150" y1="100" x2="186" y2="100" stroke="#2563eb" stroke-width="2"/><polygon points="186,100 179,96 179,104" fill="#2563eb"/><text x="167" y="93" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">2 m</text><circle cx="132" cy="84" r="3" fill="#f59e0b"/><circle cx="146" cy="75" r="3" fill="#f59e0b"/><circle cx="130" cy="108" r="3" fill="#f59e0b"/><circle cx="148" cy="122" r="3" fill="#f59e0b"/><circle cx="168" cy="117" r="3" fill="#f59e0b"/><rect x="218" y="12" width="190" height="170" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="34" fill="#0f172a" font-size="14" font-weight="900">2</text><circle cx="313" cy="98" r="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><circle cx="313" cy="98" r="3.2" fill="#1e3a8a"/><line x1="313" y1="98" x2="385" y2="98" stroke="#059669" stroke-width="2.2"/><polygon points="385,98 377,94 377,102" fill="#059669"/><text x="348" y="90" text-anchor="middle" fill="#065f46" font-size="12" font-weight="800">4 m</text><circle cx="282" cy="54" r="4" fill="#f59e0b"/><circle cx="322" cy="46" r="4" fill="#f59e0b"/><circle cx="352" cy="64" r="4" fill="#f59e0b"/><circle cx="262" cy="90" r="4" fill="#f59e0b"/><circle cx="272" cy="130" r="4" fill="#f59e0b"/><circle cx="305" cy="152" r="4" fill="#f59e0b"/><circle cx="344" cy="144" r="4" fill="#f59e0b"/></svg>',
                        items: [
                            { label: 'a) Tổng diện tích hai bồn hoa ở Phương án 1 là:', blank: 0, unit: 'm²' },
                            { label: 'b) Diện tích bồn hoa ở Phương án 2 là:', blank: 1, unit: 'm²' },
                            { label: 'c) Em có đồng ý với ý kiến của Mai không? (ghi Có hoặc Không):', blank: 2 },
                            { label: 'd) Phương án chiếm ít diện tích sân trường hơn là:', blank: 3 }
                        ],
                        blanks: [
                            { answer: 25.12, inputType: 'number', placeholder: 'Số m²...' },
                            { answer: 50.24, inputType: 'number', placeholder: 'Số m²...' },
                            { answer: 'Không', accepted: ['Không', 'khong', 'Không đồng ý', 'khong dong y', 'Em không đồng ý', 'em khong dong y'], inputType: 'text', placeholder: 'Có / Không' },
                            { answer: 'Phương án 1', accepted: ['1', 'Phương án 1', 'phuong an 1', 'pa 1', 'pa1'], inputType: 'text', placeholder: 'Nhập 1 hoặc 2' }
                        ],
                        displayAnswer: 'PA 1: 25,12 m² ; PA 2: 50,24 m² ; Không đồng ý ; Phương án 1',
                        guidance: 'Em áp dụng công thức tính diện tích hình tròn S = r × r × 3,14.<br>Ở Phương án 1, tính diện tích 1 bồn hoa trước rồi nhân với 2.<br>Sau đó so sánh hai kết quả diện tích vừa tìm được để trả lời câu hỏi về ý kiến của Mai và chọn phương án có diện tích nhỏ hơn.',
                        solution: '• Diện tích mỗi bồn hoa ở Phương án 1 là: 2 × 2 × 3,14 = 12,56 (m²).<br>Tổng diện tích hai bồn hoa ở Phương án 1 là: 12,56 × 2 = 25,12 (m²).<br>• Diện tích bồn hoa ở Phương án 2 là: 4 × 4 × 3,14 = 50,24 (m²).<br>• Vì 25,12 &lt; 50,24 nên em không đồng ý với ý kiến của Mai (diện tích hình tròn phụ thuộc vào tích của bán kính với chính nó).<br>• Kết luận: Phương án 1 chiếm ít diện tích sân trường hơn.<br>Chúc mừng em đã hoàn thành xuất sắc đề thi!'
                    }
                ]
            }
        ]
    });
})();
