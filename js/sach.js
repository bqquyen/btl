// ============================================
// SACH.JS - DỮ LIỆU SÁCH
// ============================================

$(document).ready(function() {
    'use strict';

    taiSach();
    thietLapXuLySuKien();
});

/**
 * Lấy dữ liệu sách với 30+ đầu sách
 */
function layDuLieuSach() {
    return [
        {
            id: 1,
            tieuDe: 'Kiếm Thần Quỷ Sát',
            tacGia: 'Tatsuki Fujimoto',
            theLoai: 'manga',
            gia: 45000,
            danhGia: 5,
            danhGiaSo: 234,
            anh: 'https://via.placeholder.com/180x280?text=Kieu+Than+Quy+Sat',
            mienPhi: false,
            moi: false,
            moTa: 'Một bộ manga dark fantasy đầy kịch tính'
        },
        {
            id: 2,
            tieuDe: 'Jujutsu Kaisen',
            tacGia: 'Gege Akutami',
            theLoai: 'manga',
            gia: 50000,
            danhGia: 5,
            danhGiaSo: 567,
            anh: 'https://via.placeholder.com/180x280?text=Jujutsu+Kaisen',
            mienPhi: false,
            moi: true,
            moTa: 'Cuộc chiến chống lại những con quỷ vô hình'
        },
        {
            id: 3,
            tieuDe: 'Tokyo Revengers',
            tacGia: 'Ken Wakui',
            theLoai: 'manga',
            gia: 48000,
            danhGia: 4,
            danhGiaSo: 432,
            anh: 'https://via.placeholder.com/180x280?text=Tokyo+Revengers',
            mienPhi: false,
            moi: false,
            moTa: 'Hành trình du hành thời gian để thay đổi quá khứ'
        },
        {
            id: 4,
            tieuDe: 'Thích Nghi Hay Chết',
            tacGia: 'Yohan Liou',
            theLoai: 'light-novel',
            gia: 35000,
            danhGia: 5,
            danhGiaSo: 312,
            anh: 'https://via.placeholder.com/180x280?text=Thich+Nghi+Hay+Chet',
            mienPhi: false,
            moi: true,
            moTa: 'Tự luyện để trở thành phiên bản tốt nhất của chính mình'
        },
        {
            id: 5,
            tieuDe: 'Thế Giới Khác',
            tacGia: 'Unknown',
            theLoai: 'fantasy',
            gia: 0,
            danhGia: 4,
            danhGiaSo: 145,
            anh: 'https://via.placeholder.com/180x280?text=The+Gioi+Khac',
            mienPhi: true,
            moi: false,
            moTa: 'Khám phá thế giới magic đầy bí ẩn'
        },
        {
            id: 6,
            tieuDe: 'Lời Thầm',
            tacGia: 'Unknown',
            theLoai: 'romance',
            gia: 0,
            danhGia: 5,
            danhGiaSo: 267,
            anh: 'https://via.placeholder.com/180x280?text=Loi+Tham',
            mienPhi: true,
            moi: false,
            moTa: 'Một câu chuyện tình yêu lãng mạn và buồn'
        },
        {
            id: 7,
            tieuDe: 'One Piece',
            tacGia: 'Eiichiro Oda',
            theLoai: 'manga',
            gia: 52000,
            danhGia: 5,
            danhGiaSo: 892,
            anh: 'https://via.placeholder.com/180x280?text=One+Piece',
            mienPhi: false,
            moi: false,
            moTa: 'Cuộc phiêu lưu tìm kiếm báu vật One Piece'
        },
        {
            id: 8,
            tieuDe: 'Naruto',
            tacGia: 'Masashi Kishimoto',
            theLoai: 'manga',
            gia: 50000,
            danhGia: 5,
            danhGiaSo: 756,
            anh: 'https://via.placeholder.com/180x280?text=Naruto',
            mienPhi: false,
            moi: false,
            moTa: 'Câu chuyện về một ninja tham vọng'
        },
        {
            id: 9,
            tieuDe: 'Attack on Titan',
            tacGia: 'Hajime Isayama',
            theLoai: 'manga',
            gia: 48000,
            danhGia: 5,
            danhGiaSo: 678,
            anh: 'https://via.placeholder.com/180x280?text=Attack+on+Titan',
            mienPhi: false,
            moi: false,
            moTa: 'Chiến đấu chống lại những con quái vật khổng lồ'
        },
        {
            id: 10,
            tieuDe: 'Death Note',
            tacGia: 'Tsugumi Ohba',
            theLoai: 'manga',
            gia: 42000,
            danhGia: 5,
            danhGiaSo: 543,
            anh: 'https://via.placeholder.com/180x280?text=Death+Note',
            mienPhi: false,
            moi: false,
            moTa: 'Quyển sổ tử thần với sức mạnh kinh khủng'
        },
        {
            id: 11,
            tieuDe: 'Fullmetal Alchemist',
            tacGia: 'Hiromu Arakawa',
            theLoai: 'manga',
            gia: 46000,
            danhGia: 5,
            danhGiaSo: 621,
            anh: 'https://via.placeholder.com/180x280?text=Fullmetal+Alchemist',
            mienPhi: false,
            moi: false,
            moTa: 'Những anh em tìm kiếm viên đá hiền nhân'
        },
        {
            id: 12,
            tieuDe: 'Demon Slayer',
            tacGia: 'Koyoharu Gotouge',
            theLoai: 'manga',
            gia: 49000,
            danhGia: 5,
            danhGiaSo: 734,
            anh: 'https://via.placeholder.com/180x280?text=Demon+Slayer',
            mienPhi: false,
            moi: true,
            moTa: 'Cuộc chiến với những con quỷ đêm tối'
        },
        {
            id: 13,
            tieuDe: 'My Hero Academia',
            tacGia: 'Kohei Horikoshi',
            theLoai: 'manga',
            gia: 47000,
            danhGia: 5,
            danhGiaSo: 589,
            anh: 'https://via.placeholder.com/180x280?text=My+Hero+Academia',
            mienPhi: false,
            moi: false,
            moTa: 'Học viện anh hùng và những siêu năng lực'
        },
        {
            id: 14,
            tieuDe: 'Bleach',
            tacGia: 'Tite Kubo',
            theLoai: 'manga',
            gia: 44000,
            danhGia: 4,
            danhGiaSo: 456,
            anh: 'https://via.placeholder.com/180x280?text=Bleach',
            mienPhi: false,
            moi: false,
            moTa: 'Một thế giới của linh hồn và những kẻ thợ săn'
        },
        {
            id: 15,
            tieuDe: 'Dragon Ball',
            tacGia: 'Akira Toriyama',
            theLoai: 'manga',
            gia: 43000,
            danhGia: 5,
            danhGiaSo: 612,
            anh: 'https://via.placeholder.com/180x280?text=Dragon+Ball',
            mienPhi: false,
            moi: false,
            moTa: 'Những viên ngọc rồng huyền thoại'
        },
        {
            id: 16,
            tieuDe: 'Solo Leveling',
            tacGia: 'Chu-Gong',
            theLoai: 'light-novel',
            gia: 55000,
            danhGia: 5,
            danhGiaSo: 823,
            anh: 'https://via.placeholder.com/180x280?text=Solo+Leveling',
            mienPhi: false,
            moi: true,
            moTa: 'Một Hunter yếu nhất trở thành mạnh nhất'
        },
        {
            id: 17,
            tieuDe: 'Sword Art Online',
            tacGia: 'Reki Kawahara',
            theLoai: 'light-novel',
            gia: 42000,
            danhGia: 4,
            danhGiaSo: 534,
            anh: 'https://via.placeholder.com/180x280?text=Sword+Art+Online',
            mienPhi: false,
            moi: false,
            moTa: 'Thế giới game VRMMO đầy nguy hiểm'
        },
        {
            id: 18,
            tieuDe: 'That Time I Got Reincarnated',
            tacGia: 'Fuse',
            theLoai: 'light-novel',
            gia: 41000,
            danhGia: 5,
            danhGiaSo: 467,
            anh: 'https://via.placeholder.com/180x280?text=Reincarnated+Slime',
            mienPhi: false,
            moi: false,
            moTa: 'Tái sinh thành một Slime trong thế giới khác'
        },
        {
            id: 19,
            tieuDe: 'Re:ZERO',
            tacGia: 'Tappei Nagatsuki',
            theLoai: 'light-novel',
            gia: 43000,
            danhGia: 5,
            danhGiaSo: 523,
            anh: 'https://via.placeholder.com/180x280?text=Re+ZERO',
            mienPhi: false,
            moi: false,
            moTa: 'Du hành thời gian để cứu những người yêu thích'
        },
        {
            id: 20,
            tieuDe: 'Overlord',
            tacGia: 'Kugane Maruyama',
            theLoai: 'light-novel',
            gia: 42500,
            danhGia: 4,
            danhGiaSo: 412,
            anh: 'https://via.placeholder.com/180x280?text=Overlord',
            mienPhi: false,
            moi: false,
            moTa: 'Vị vua phù thủy chinh phục thế giới'
        },
        {
            id: 21,
            tieuDe: 'Spy x Family',
            tacGia: 'Tatsuya Endo',
            theLoai: 'manga',
            gia: 48000,
            danhGia: 5,
            danhGiaSo: 645,
            anh: 'https://via.placeholder.com/180x280?text=Spy+x+Family',
            mienPhi: false,
            moi: true,
            moTa: 'Một gia đình bí mật với những sứ mệnh riêng'
        },
        {
            id: 22,
            tieuDe: 'Jujutsu Kaisen 0',
            tacGia: 'Gege Akutami',
            theLoai: 'manga',
            gia: 46000,
            danhGia: 5,
            danhGiaSo: 389,
            anh: 'https://via.placeholder.com/180x280?text=Jujutsu+Kaisen+0',
            mienPhi: false,
            moi: false,
            moTa: 'Prequel của Jujutsu Kaisen'
        },
        {
            id: 23,
            tieuDe: 'Haikyuu!!',
            tacGia: 'Haruichi Furudate',
            theLoai: 'manga',
            gia: 44000,
            danhGia: 5,
            danhGiaSo: 521,
            anh: 'https://via.placeholder.com/180x280?text=Haikyu',
            mienPhi: false,
            moi: false,
            moTa: 'Bóng chuyền và đam mê của những thanh niên'
        },
        {
            id: 24,
            tieuDe: 'Steins;Gate',
            tacGia: 'Chiyomaru Shikura',
            theLoai: 'light-novel',
            gia: 40000,
            danhGia: 5,
            danhGiaSo: 334,
            anh: 'https://via.placeholder.com/180x280?text=Steins+Gate',
            mienPhi: false,
            moi: false,
            moTa: 'Dãn thời gian và những hệ quả của nó'
        },
        {
            id: 25,
            tieuDe: 'Classroom of the Elite',
            tacGia: 'Syougo Kinugasa',
            theLoai: 'light-novel',
            gia: 41000,
            danhGia: 4,
            danhGiaSo: 267,
            anh: 'https://via.placeholder.com/180x280?text=Classroom+Elite',
            mienPhi: false,
            moi: false,
            moTa: 'Trường học với những kỳ thi từ nỏ hàng'
        },
        {
            id: 26,
            tieuDe: 'Chainsaw Man',
            tacGia: 'Tatsuki Fujimoto',
            theLoai: 'manga',
            gia: 49000,
            danhGia: 5,
            danhGiaSo: 712,
            anh: 'https://via.placeholder.com/180x280?text=Chainsaw+Man',
            mienPhi: false,
            moi: true,
            moTa: 'Một con người nửa quỷ nửa máy cưa'
        },
        {
            id: 27,
            tieuDe: 'Cowboy Bebop',
            tacGia: 'Hajime Yatate',
            theLoai: 'manga',
            gia: 45000,
            danhGia: 5,
            danhGiaSo: 478,
            anh: 'https://via.placeholder.com/180x280?text=Cowboy+Bebop',
            mienPhi: false,
            moi: false,
            moTa: 'Những thanh niên tuổi trẻ phiêu bạt không gian'
        },
        {
            id: 28,
            tieuDe: 'Code Geass',
            tacGia: 'Ichiro Okouchi',
            theLoai: 'manga',
            gia: 46000,
            danhGia: 5,
            danhGiaSo: 556,
            anh: 'https://via.placeholder.com/180x280?text=Code+Geass',
            mienPhi: false,
            moi: false,
            moTa: 'Sức mạnh của Geass thay đổi cả thế giới'
        },
        {
            id: 29,
            tieuDe: 'Vinland Saga',
            tacGia: 'Makoto Yukimura',
            theLoai: 'manga',
            gia: 51000,
            danhGia: 5,
            danhGiaSo: 634,
            anh: 'https://via.placeholder.com/180x280?text=Vinland+Saga',
            mienPhi: false,
            moi: false,
            moTa: 'Lịch sử Vikings và những cuộc chiến'
        },
        {
            id: 30,
            tieuDe: 'Mob Psycho 100',
            tacGia: 'ONE',
            theLoai: 'manga',
            gia: 43000,
            danhGia: 5,
            danhGiaSo: 423,
            anh: 'https://via.placeholder.com/180x280?text=Mob+Psycho+100',
            mienPhi: false,
            moi: false,
            moTa: 'Một cậu bé với siêu năng lực tâm linh'
        }
    ];
}

/**
 * Tải và hiển thị sách
 */
function taiSach() {
    const sach = layDuLieuSach();
    hienThiSachGrid(sach);
}

/**
 * Hiển thị sách trong grid
 */
function hienThiSachGrid(sach) {
    let html = '';
    
    sach.forEach(s => {
        const sao = tao_sao(s.danhGia);
        const textGia = s.mienPhi ? 'Miễn phí' : dinh_dang_tien(s.gia);
        const classGia = s.mienPhi ? 'free' : '';
        const classBadgeGia = s.mienPhi ? 'free' : '';
        
        html += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3">
                <div class="product-card">
                    <div class="product-image">
                        <img src="${s.anh}" alt="${s.tieuDe}" class="img-fluid">
                        <span class="price-badge ${classBadgeGia}">
                            ${s.mienPhi ? 'MIỄN PHÍ' : dinh_dang_tien(s.gia)}
                        </span>
                        ${s.moi ? '<span class="special-badge new">MỚI</span>' : ''}
                        ${s.danhGia >= 5 ? '<span class="special-badge popular">HOT</span>' : ''}
                    </div>
                    <div class="product-info">
                        <span class="product-category">${s.theLoai}</span>
                        <h3 class="product-title">${s.tieuDe}</h3>
                        <p class="product-author">${s.tacGia}</p>
                        <div class="product-rating">
                            <span class="stars">${sao}</span>
                            <span class="reviews">(${s.danhGiaSo} đánh giá)</span>
                        </div>
                        <p class="product-price ${classGia}">${textGia}</p>
                        <p class="product-description">${s.moTa}</p>
                        <div class="product-actions">
                            <a href="chitietsach.html?id=${s.id}" class="btn btn-view">
                                <i class="bi bi-eye"></i> Xem
                            </a>
                            <button class="btn btn-success" onclick="them_vao_gio('${s.tieuDe}', ${s.gia})">
                                <i class="bi bi-cart-plus"></i> Thêm
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    $('.product-grid').html(html);
}

/**
 * Tạo sao đánh giá
 */
function tao_sao(danhGia) {
    let sao = '';
    for (let i = 1; i <= 5; i++) {
        sao += i <= danhGia ? '★' : '☆';
    }
    return sao;
}

/**
 * Thiết lập xử lý sự kiện
 */
function thietLapXuLySuKien() {
    $('.sort-select').change(function() {
        const sapXepTheo = $(this).val();
        console.log('Sort by:', sapXepTheo);
    });

    $('.filter-category').change(function() {
        console.log('Filter changed');
    });

    $('.price-range').on('input', function() {
        console.log('Price range changed');
    });
}

/**
 * Định dạng tiền tệ VND
 */
function dinh_dang_tien(soTien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(soTien);
}

/**
 * Thêm vào giỏ hàng
 */
function them_vao_gio(tieuDe, gia) {
    let gioHang = JSON.parse(localStorage.getItem('bookstoreCart') || '[]');
    
    const item = {
        id: Date.now(),
        tieuDe: tieuDe,
        gia: gia,
        soLuong: 1,
        thoiGian: new Date().getTime()
    };
    
    gioHang.push(item);
    localStorage.setItem('bookstoreCart', JSON.stringify(gioHang));
    hienThiThongBao(`${tieuDe} đã được thêm vào giỏ hàng!`, 'success');
    cap_nhat_so_luong_gio(gioHang.length);
}

/**
 * Hiển thị thông báo
 */
function hienThiThongBao(tinNhan, loai = 'info') {
    const classThongBao = loai === 'success' ? 'alert-success' : 'alert-info';
    const htmlThongBao = `
        <div class="alert ${classThongBao} alert-dismissible fade show" role="alert" style="position: fixed; top: 20px; right: 20px; z-index: 9999; min-width: 300px;">
            ${tinNhan}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    $('body').append(htmlThongBao);
    
    setTimeout(() => {
        $('.alert').fadeOut(function() { $(this).remove(); });
    }, 3000);
}

/**
 * Cập nhật số lượng giỏ hàng
 */
function cap_nhat_so_luong_gio(dem) {
    $('.cart-badge').text(dem).show();
}

/**
 * Lấy tham số URL
 */
function lay_tham_so_url(ten) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(ten);
}