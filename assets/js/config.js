/* =========================================================
   CONFIG.JS
   Toàn bộ dữ liệu / thông tin cấu hình của thiệp cưới.
   Chỉ cần chỉnh sửa trong file này, không cần đụng vào
   các file render.js / main.js.
   ========================================================= */

const CONFIG = {

    /* ---------- Thông tin cô dâu chú rể (dùng cho intro & section 1) ---------- */
    couple: {
        groomName: "Phan Thông",
        brideName: "Thùy Trang",
        groomRole: "Chú rể",
        brideRole: "Cô dâu",
        inviteDate: "02 tháng 08, 2026",
        thanMoi: "Thân Mời",
        tagline: "✦ LOVE NEVER FAILS ✦",
        photo: "./assets/images/anh_phong.jpg"
    },

    /* ---------- Thông tin cha mẹ hai bên ---------- */
    parents: {
        groom: {
            label: "Ông Bà",
            names: ["Phan Trọng Tuệ", "Nguyễn Thị Huệ"],
            address: "Tổ Dân Phố Song Khê,<br>Xã Cổ Lễ, Nam Định"
        },
        bride: {
            label: "Ông Bà",
            names: ["Nguyễn Minh Sáng", "Phùng Thị Đức"],
            address: "38 Khu Hoa Lư ,<br>Kim Bôi, Tỉnh Phú Thọ"
        }
    },

    /* ---------- Khối "Save the date" ---------- */
    saveTheDate: {
        groomFullName: "Phan Văn Thông",
        brideFullName: "Nguyễn Thị Thùy Trang",
        ceremonyLabel: "LỄ VU QUY ĐƯỢC CỬ HÀNH TẠI",
        ceremonyPlace: "TƯ GIA NHÀ GÁI",
        ceremonyTime: "07:00",
        weekday: "CHỦ NHẬT",
        day: "02",
        month: "THÁNG 08",
        year: "2026",
        lunar: "(Tức ngày 20/06 năm Bính Ngọ)"
    },

    /* ---------- Đếm ngược ---------- */
    // Định dạng ISO, dùng cho new Date(...)
    weddingDateISO: "2026-08-02T07:00:00",

    /* ---------- Địa điểm tổ chức ---------- */
    location: {
        title: "ĐỊA ĐIỂM TỔ CHỨC",
        name: "TƯ GIA NHÀ GÁI",
        mapEmbedUrl: "https://maps.google.com/maps?q=20.6710645,105.5367904&z=17&output=embed",
        address: "38 Khu Hoa Lư, Kim Bôi, Tỉnh Phú Thọ",
        directionUrl: "https://maps.google.com/maps?q=20.6710645,105.5367904"
    },

    /* ---------- Album ảnh ---------- */
    gallery: [
        { src: "./assets/images/anh_tc_4.jpg", layout: "large", reveal: "scale" },

        { src: "./assets/images/anh_tc_1.jpg", layout: "half", reveal: "left" },
        { src: "./assets/images/anh_tc_2.jpg", layout: "half", reveal: "right" },
        { src: "./assets/images/anh_tc_3.jpg", layout: "half", reveal: "left" },


        { src: "./assets/images/anh_tc_5.jpg", layout: "third", reveal: "left" },
        { src: "./assets/images/anh_tc_7.jpg", layout: "third", reveal: "right" },

        { src: "./assets/images/anh_tc_8.jpg", layout: "half", reveal: "left" },
        { src: "./assets/images/anh_tc_9.jpg", layout: "half", reveal: "right" },

        { src: "./assets/images/anh_tc_10.jpg", layout: "half", reveal: "scale" },

        { src: "./assets/images/anh_tc_11.jpg", layout: "half", reveal: "left" },
        { src: "./assets/images/anh_tc_12.jpg", layout: "half", reveal: "right" }
    ],
    /* ---------- Lịch trình ngày cưới ---------- */
    timeline: [
        {time: "07:00", title: "Lễ Ăn Hỏi", place: "TƯ GIA NHÀ GÁI", side: "left"},
        {time: "08:00", title: "Lễ Vu Quy", place: "TƯ GIA NHÀ GÁI", side: "right"},
        {time: "11:30", title: "Lễ Thành Hôn", place: "TƯ GIA NHÀ TRAI", side: "left"},
        {time: "11:30", title: "Tiệc cơm ", place: "TƯ GIA NHÀ TRAI", side: "right"},
        {time: "12:30", title: "Chụp Hình", place: "LƯU NIỆM", side: "left"},
    ],

    /* ---------- API Google Apps Script (lời chúc) ---------- */
    wishApiUrl: "https://script.google.com/macros/s/AKfycby24-8M3RYZ0oTBRCecwm_A-zk0oMEXE1WaxwqVWoyaGSjlyU8b6I5EP6j5FeQqJtOXIQ/exec",

    /* ---------- Thông tin ngân hàng / VietQR (phong bao mừng cưới) ---------- */
    bank: {
        bankCode: "MB",                 // mã ngân hàng VietQR: VCB, TCB, MB, ACB, BIDV, VTB...
        accountNo: "0372610415",      // số tài khoản, không khoảng trắng
        accountNameNoAccent: "NGUYEN THI THUY TRANG", // tên chủ tài khoản KHÔNG DẤU (dùng để sinh QR)
        transferNote: "Mung cuoi Thuy Trang va Phan Thong", // nội dung chuyển khoản (không dấu)

        // Thông tin hiển thị đẹp (có dấu) trong popup
        displayBankName: "MB BANK",
        displayOwnerName: "NGUYỄN THỊ THÙY TRANG",
        displayAccountNo: "0372610415",
        displayNote: "Mừng cưới Thùy Trang & Phan Thông "
    },

    /* ---------- Hiệu ứng nền (cánh hoa rơi / bụi vàng) ---------- */
    effects: {
        petalCount: 18,
        petalBurstOnOpen: 25,
        dustCount: 60
    }
};