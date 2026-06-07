// ============================================
// CHINH.JS - TẬP TIN JAVASCRIPT CHÍNH
// BookStore - Trang web bán sách
// ============================================

// Document Ready
$(document).ready(function() {
    'use strict';

    // Khởi tạo các thành phần
    khoiTaoGioHang();
    khoiTaoTheSach();
    khoiTaoBoLoc();
    khoiTaoOtimKiem();
    khoiTaoNutSoLuong();
    khoiTaoYeuThich();
    khoiTaoHieuUngCuon();
});

// ============================================
// CHỨC NĂNG GIỎ HÀNG
// ============================================

/**
 * Khởi tạo chức năng giỏ hàng
 */
function khoiTaoGioHang() {
    const gioHang = layGioHang();
    capNhatSoLuongGio(gioHang.length);

    $(document).on('click', '.btn:contains("Thêm vào giỏ")', function() {
        const tieuDeSach = $(this).closest('.book-card').find('.card-title').text();
        const giaSach = $(this).closest('.book-card').find('.text-primary').first().text();
        themVaoGio(tieuDeSach, giaSach);
        hienThiThongBao('Thêm vào giỏ hàng thành công!', 'success');
    });

    $(document).on('click', '.btn-outline-danger', function() {
        $(this).closest('tr').fadeOut(300, function() {
            $(this).remove();
        });
        hienThiThongBao('Xóa khỏi giỏ hàng thành công!', 'info');
    });
}

/**
 * Lấy giỏ hàng từ localStorage
 */
function layGioHang() {
    const gioHang = localStorage.getItem('bookstoreCart');
    return gioHang ? JSON.parse(gioHang) : [];
}

/**
 * Lưu giỏ hàng vào localStorage
 */
function luuGioHang(gioHang) {
    localStorage.setItem('bookstoreCart', JSON.stringify(gioHang));
}

/**
 * Thêm mục vào giỏ hàng
 */
function themVaoGio(tieuDe, gia) {
    const gioHang = layGioHang();
    const item = {
        id: Date.now(),
        tieuDe: tieuDe,
        gia: gia,
        soLuong: 1,
        thoiGianThem: new Date()
    };
    gioHang.push(item);
    luuGioHang(gioHang);
    capNhatSoLuongGio(gioHang.length);
}

/**
 * Xóa mục khỏi giỏ hàng
 */
function xoaKhoiGio(idItem) {
    let gioHang = layGioHang();
    gioHang = gioHang.filter(item => item.id !== idItem);
    luuGioHang(gioHang);
    capNhatSoLuongGio(gioHang.length);
}

/**
 * Cập nhật số lượng trên badge giỏ hàng
 */
function capNhatSoLuongGio(dem) {
    $('.badge').text(dem);
}

/**
 * Tính tổng tiền giỏ hàng
 */
function tinhTongGioHang() {
    let tong = 0;
    $('tr').each(function() {
        const gia = parseInt($(this).find('td:eq(1)').text().replace(/\D/g, ''));
        const soLuong = parseInt($(this).find('.form-control').val());
        if (!isNaN(gia) && !isNaN(soLuong)) {
            tong += gia * soLuong;
        }
    });
    return tong;
}

// ============================================
// CHỨC NĂNG SẢN PHẨM
// ============================================

/**
 * Khởi tạo tương tác thẻ sách
 */
function khoiTaoTheSach() {
    $(document).on('mouseenter', '.book-card', function() {
        $(this).animate({
            opacity: 0.95
        }, 200);
    });

    $(document).on('mouseleave', '.book-card', function() {
        $(this).animate({
            opacity: 1
        }, 200);
    });

    $(document).on('click', '.btn:contains("Xem chi tiết")', function() {
        // Link handled by href
    });
}

/**
 * Hiển thị đánh giá sản phẩm
 */
function hienThiDanhGia(diemDanhGia) {
    let sao = '';
    for (let i = 0; i < 5; i++) {
        if (i < Math.floor(diemDanhGia)) {
            sao += '<span class="text-warning">★</span>';
        } else if (i < diemDanhGia) {
            sao += '<span class="text-warning">☆</span>';
        } else {
            sao += '<span class="text-warning">☆</span>';
        }
    }
    return sao;
}

// ============================================
// CHỨC NĂNG BỘ LỌC
// ============================================

/**
 * Khởi tạo chức năng bộ lọc
 */
function khoiTaoBoLoc() {
    $(document).on('change', '.form-check-input', function() {
        apDungBoLoc();
    });

    $(document).on('change', '.form-range', function() {
        apDungBoLoc();
    });

    $(document).on('change', '.form-select', function() {
        sapXepSanPham($(this).val());
    });
}

/**
 * Áp dụng bộ lọc lên sản phẩm
 */
function apDungBoLoc() {
    const cacTheLoaiDaChon = [];
    const giaMax = $('.form-range').val();

    $('.form-check-input:checked').each(function() {
        cacTheLoaiDaChon.push($(this).attr('id'));
    });

    console.log('Filters applied:', {
        categories: cacTheLoaiDaChon,
        maxPrice: giaMax
    });
}

/**
 * Sắp xếp sản phẩm
 */
function sapXepSanPham(sapXepTheo) {
    console.log('Sorting by:', sapXepTheo);
}

// ============================================
// CHỨC NĂNG TÌM KIẾM
// ============================================

/**
 * Khởi tạo ô tìm kiếm
 */
function khoiTaoOtimKiem() {
    $(document).on('submit', 'form', function(e) {
        const tuTimKiem = $(this).find('input[type="search"]').val();
        if (!tuTimKiem.trim()) {
            e.preventDefault();
            hienThiThongBao('Vui lòng nhập từ khóa tìm kiếm', 'warning');
        }
    });

    $(document).on('keyup', 'input[type="search"]', function() {
        const tuKhoa = $(this).val();
        if (tuKhoa.length > 2) {
            // Autocomplete logic here
        }
    });
}

// ============================================
// CHỨC NĂNG NÚT SỐ LƯỢNG
// ============================================

/**
 * Khởi tạo nút điều chỉnh số lượng
 */
function khoiTaoNutSoLuong() {
    $(document).on('click', 'button:contains("−")', function() {
        const input = $(this).parent().find('input');
        let giaTri = parseInt(input.val());
        if (giaTri > 1) {
            input.val(giaTri - 1);
            capNhatHienThiGio();
        }
    });

    $(document).on('click', 'button:contains("+")', function() {
        const input = $(this).parent().find('input');
        let giaTri = parseInt(input.val());
        input.val(giaTri + 1);
        capNhatHienThiGio();
    });

    $(document).on('change', '.input-group input[type="number"]', function() {
        let giaTri = parseInt($(this).val());
        if (isNaN(giaTri) || giaTri < 1) {
            $(this).val(1);
        }
        if (giaTri > 100) {
            $(this).val(100);
        }
        capNhatHienThiGio();
    });
}

/**
 * Cập nhật hiển thị giỏ hàng (tổng tiền)
 */
function capNhatHienThiGio() {
    const tong = tinhTongGioHang();
    $('.h4.text-primary').text(tong.toLocaleString('vi-VN') + ' VNĐ');
}

// ============================================
// CHỨC NĂNG YÊU THÍCH
// ============================================

/**
 * Khởi tạo chức năng yêu thích
 */
function khoiTaoYeuThich() {
    $(document).on('click', '.btn-outline-secondary:contains("Yêu thích")', function() {
        $(this).toggleClass('btn-outline-secondary btn-danger');
        const tieuDeSach = $(this).closest('.book-card').find('.card-title').text();
        
        if ($(this).hasClass('btn-danger')) {
            themVaoYeuThich(tieuDeSach);
            hienThiThongBao('Thêm vào danh sách yêu thích!', 'success');
        } else {
            xoaKhoiYeuThich(tieuDeSach);
            hienThiThongBao('Xóa khỏi danh sách yêu thích!', 'info');
        }
    });
}

/**
 * Thêm vào yêu thích
 */
function themVaoYeuThich(tieuDe) {
    let dsYeuThich = localStorage.getItem('wishlist') || '[]';
    dsYeuThich = JSON.parse(dsYeuThich);
    if (!dsYeuThich.includes(tieuDe)) {
        dsYeuThich.push(tieuDe);
        localStorage.setItem('wishlist', JSON.stringify(dsYeuThich));
    }
}

/**
 * Xóa khỏi yêu thích
 */
function xoaKhoiYeuThich(tieuDe) {
    let dsYeuThich = localStorage.getItem('wishlist') || '[]';
    dsYeuThich = JSON.parse(dsYeuThich);
    dsYeuThich = dsYeuThich.filter(item => item !== tieuDe);
    localStorage.setItem('wishlist', JSON.stringify(dsYeuThich));
}

// ============================================
// CHỨC NĂNG THÔNG BÁO
// ============================================

/**
 * Hiển thị thông báo
 */
function hienThiThongBao(tinNhan, loai = 'info') {
    const classThongBao = {
        'success': 'alert-success',
        'error': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    };

    const $thongBao = $(`
        <div class="alert ${classThongBao[loai]} alert-dismissible fade show" role="alert" style="position: fixed; top: 20px; right: 20px; z-index: 9999; min-width: 300px;">
            ${tinNhan}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `);

    $('body').append($thongBao);

    setTimeout(() => {
        $thongBao.fadeOut(300, function() {
            $(this).remove();
        });
    }, 4000);
}

// ============================================
// CHỨC NĂNG HIỆU ỨNG CUỘN
// ============================================

/**
 * Khởi tạo hiệu ứng cuộn
 */
function khoiTaoHieuUngCuon() {
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) {
            if (!$('.scroll-to-top').length) {
                $('body').append(`
                    <button class="scroll-to-top btn btn-primary" style="position: fixed; bottom: 20px; right: 20px; z-index: 999; border-radius: 50%; width: 50px; height: 50px; padding: 0; display: flex; align-items: center; justify-content: center;">
                        <i class="bi bi-arrow-up"></i>
                    </button>
                `);
            }
        } else {
            $('.scroll-to-top').remove();
        }
    });

    $(document).on('click', '.scroll-to-top', function() {
        $('html, body').animate({scrollTop: 0}, 300);
    });

    $(window).on('scroll', function() {
        $('.book-card').each(function() {
            if (laPhanTuTrongViewport(this)) {
                $(this).addClass('animated fadeInUp');
            }
        });
    });
}

/**
 * Kiểm tra phần tử có trong viewport không
 */
function laPhanTuTrongViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ============================================
// CHỨC NĂNG KIỂM TRA FORM
// ============================================

/**
 * Kiểm tra email hợp lệ
 */
function kiemTraEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Kiểm tra số điện thoại (Việt Nam)
 */
function kiemTraDienThoai(dienThoai) {
    const re = /^(0|\+84)[0-9]{9,10}$/;
    return re.test(dienThoai);
}

/**
 * Kiểm tra form
 */
function kiemTraForm(idForm) {
    let hopLe = true;
    $(`#${idForm}`).find('input, textarea, select').each(function() {
        if (!$(this).val().trim()) {
            $(this).addClass('is-invalid');
            hopLe = false;
        } else {
            $(this).removeClass('is-invalid');
        }
    });
    return hopLe;
}

/**
 * Kiểm tra mật khẩu mạnh
 */
function kiemTraMatKhau(matKhau) {
    // Ít nhất 8 ký tự, có chữ hoa, chữ thường và số
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return re.test(matKhau);
}

// ============================================
// HÀM TIỆN ÍCH
// ============================================

/**
 * Định dạng tiền tệ VND
 */
function dinhDangTien(soTien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(soTien);
}

/**
 * Hàm debounce
 */
function debounce(func, thoiGianCho) {
    let timeout;
    return function thucThi(...args) {
        const sau = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(sau, thoiGianCho);
    };
}

/**
 * Kiểm tra thiết bị di động
 */
function laThietBiDiDong() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Lấy tham số từ URL
 */
function layThamSoUrl(thongSo) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(thongSo);
}

/**
 * Lưu tùy chọn người dùng
 */
function luuTuyChon(khoa, giaTri) {
    localStorage.setItem(`pref_${khoa}`, JSON.stringify(giaTri));
}

/**
 * Lấy tùy chọn người dùng
 */
function layTuyChon(khoa) {
    const giaTri = localStorage.getItem(`pref_${khoa}`);
    return giaTri ? JSON.parse(giaTri) : null;
}

// ============================================
// CHỨC NĂNG PHÂN TÍCH
// ============================================

/**
 * Theo dõi lượt xem sản phẩm
 */
function theoDoiXemSanPham(idSanPham) {
    console.log('Product viewed:', idSanPham);
}

/**
 * Theo dõi sự kiện giỏ hàng
 */
function theoDoiSuKienGio(hanhDong, idSanPham) {
    console.log('Cart event:', hanhDong, idSanPham);
}

/**
 * Theo dõi lượt xem trang
 */
function theoDoiXemTrang(trang) {
    console.log('Page viewed:', trang);
}

// ============================================
// XỬ LÝ LỖI
// ============================================

$(document).ajaxError(function(event, jqxhr, settings, thrownError) {
    hienThiThongBao('Có lỗi xảy ra. Vui lòng thử lại!', 'error');
    console.error('AJAX Error:', thrownError);
});

window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

// ============================================
// KHỞI TẠO
// ============================================

console.log('BookStore application loaded successfully');