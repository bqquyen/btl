$(document).ready(function() {
    'use strict';

    khoiTaoTrangGio();
    thietLapXuLySuKienGio();
    capNhatHienThiGio();
});

function khoiTaoTrangGio() {
    taiDanhSachGio();
    tinhToanVaHienThiTong();
}

/**
 * Tải và hiển thị các mục trong giỏ hàng
 */
function taiDanhSachGio() {
    const gioHang = layGioTuKhoLuu();
    
    if (gioHang.length === 0) {
        hienThiGioRong();
    } else {
        hienThiMucGio(gioHang);
    }
}

/**
 * Lấy giỏ hàng từ localStorage
 */
function layGioTuKhoLuu() {
    const gioHang = localStorage.getItem('bookstoreCart');
    return gioHang ? JSON.parse(gioHang) : [];
}

/**
 * Lưu giỏ hàng vào localStorage
 */
function luuGioVaoKho(gioHang) {
    localStorage.setItem('bookstoreCart', JSON.stringify(gioHang));
}

/**
 * Hiển thị thông báo giỏ hàng trống
 */
function hienThiGioRong() {
    const container = $('table tbody');
    container.html(`
        <tr>
            <td colspan="5" class="text-center py-5">
                <i class="bi bi-bag-x" style="font-size: 3rem; color: #ccc;"></i>
                <p class="mt-3 text-muted">Giỏ hàng của bạn đang trống</p>
                <a href="sach.html" class="btn btn-primary mt-2">Tiếp tục mua sắm</a>
            </td>
        </tr>
    `);
}

// ============================================
// CHỨC NĂNG HIỂN THỊ
// ============================================

/**
 * Hiển thị các mục trong giỏ hàng
 */
function hienThiMucGio(gioHang) {
    const container = $('table tbody');
    let html = '';

    gioHang.forEach((item, index) => {
        const giaSach = typeof item.gia === 'number' ? item.gia : parseInt(item.gia.replace(/\D/g, ''));
        const tongTien = (giaSach * item.soLuong).toLocaleString('vi-VN');

        html += `
            <tr>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="book-thumb bg-secondary d-flex align-items-center justify-content-center me-3" style="width: 60px; height: 80px;">
                            <i class="bi bi-book-fill text-white"></i>
                        </div>
                        <div>
                            <h6 class="mb-1">
                                <a href="chitietsach.html" class="text-decoration-none">${item.tieuDe || item.title}</a>
                            </h6>
                            <p class="text-muted small mb-0">Tác giả: Unknown</p>
                        </div>
                    </div>
                </td>
                <td>${dinh_dang_tien(giaSach)}</td>
                <td>
                    <div class="input-group input-group-sm" style="width: 100px;">
                        <button class="btn btn-outline-secondary giam-sl" type="button" data-index="${index}">−</button>
                        <input type="number" class="form-control text-center nhap-so-luong" value="${item.soLuong}" data-index="${index}" min="1" max="100">
                        <button class="btn btn-outline-secondary tang-sl" type="button" data-index="${index}">+</button>
                    </div>
                </td>
                <td class="fw-bold tong-tien">${tongTien} VNĐ</td>
                <td>
                    <button class="btn btn-sm btn-outline-danger xoa-muc" type="button" data-index="${index}">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    container.html(html);
}

/**
 * Tính toán và hiển thị tổng tiền
 */
function tinhToanVaHienThiTong() {
    const gioHang = layGioTuKhoLuu();
    let tamTinh = 0;

    gioHang.forEach(item => {
        const gia = typeof item.gia === 'number' ? item.gia : parseInt(item.gia.replace(/\D/g, ''));
        tamTinh += gia * item.soLuong;
    });

    const phiVanChuyen = 0;
    const giamGia = 0;
    const tong = tamTinh + phiVanChuyen - giamGia;

    $('.h4.text-primary').text(tong.toLocaleString('vi-VN') + ' VNĐ');
    
    $('table tbody tr').each(function(index) {
        const gioHang = layGioTuKhoLuu();
        if (gioHang[index]) {
            const gia = typeof gioHang[index].gia === 'number' ? gioHang[index].gia : parseInt(gioHang[index].gia.replace(/\D/g, ''));
            const sl = parseInt($(this).find('.nhap-so-luong').val());
            const tongTien = (gia * sl).toLocaleString('vi-VN');
            $(this).find('.tong-tien').text(tongTien + ' VNĐ');
        }
    });
}

/**
 * Định dạng tiền tệ
 */
function dinh_dang_tien(soTien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(soTien);
}

// ============================================
// XỬ LÝ SỰ KIỆN
// ============================================

/**
 * Thiết lập xử lý sự kiện giỏ hàng
 */
function thietLapXuLySuKienGio() {
    // Giảm số lượng
    $(document).on('click', '.giam-sl', function() {
        const index = $(this).data('index');
        const gioHang = layGioTuKhoLuu();
        if (gioHang[index] && gioHang[index].soLuong > 1) {
            gioHang[index].soLuong--;
            luuGioVaoKho(gioHang);
            hienThiMucGio(gioHang);
            tinhToanVaHienThiTong();
            hienThiThongBao('Số lượng đã được cập nhật', 'info');
        }
    });

    // Tăng số lượng
    $(document).on('click', '.tang-sl', function() {
        const index = $(this).data('index');
        const gioHang = layGioTuKhoLuu();
        if (gioHang[index] && gioHang[index].soLuong < 100) {
            gioHang[index].soLuong++;
            luuGioVaoKho(gioHang);
            hienThiMucGio(gioHang);
            tinhToanVaHienThiTong();
            hienThiThongBao('Số lượng đã được cập nhật', 'info');
        }
    });

    // Nhập số lượng trực tiếp
    $(document).on('change', '.nhap-so-luong', function() {
        const index = $(this).data('index');
        let giaTri = parseInt($(this).val());

        if (isNaN(giaTri) || giaTri < 1) {
            giaTri = 1;
        }
        if (giaTri > 100) {
            giaTri = 100;
        }

        const gioHang = layGioTuKhoLuu();
        gioHang[index].soLuong = giaTri;
        luuGioVaoKho(gioHang);
        
        $(this).val(giaTri);
        tinhToanVaHienThiTong();
        hienThiThongBao('Số lượng đã được cập nhật', 'info');
    });

    // Xóa mục
    $(document).on('click', '.xoa-muc', function() {
        const index = $(this).data('index');
        const gioHang = layGioTuKhoLuu();
        
        const tieuDeItem = gioHang[index].tieuDe || gioHang[index].title;
        gioHang.splice(index, 1);
        luuGioVaoKho(gioHang);

        if (gioHang.length === 0) {
            hienThiGioRong();
        } else {
            hienThiMucGio(gioHang);
        }

        tinhToanVaHienThiTong();
        cap_nhat_so_luong_gio(gioHang.length);
        hienThiThongBao(`Đã xóa "${tieuDeItem}" khỏi giỏ hàng`, 'info');
    });

    // Cập nhật giỏ hàng
    $(document).on('click', '.btn-outline-secondary:contains("Cập nhật")', function() {
        tinhToanVaHienThiTong();
        hienThiThongBao('Giỏ hàng đã được cập nhật', 'success');
    });

    // Thanh toán
    $(document).on('click', '.btn-primary:contains("Thanh toán")', function() {
        const gioHang = layGioTuKhoLuu();
        if (gioHang.length === 0) {
            hienThiThongBao('Giỏ hàng của bạn đang trống', 'warning');
            return;
        }
        window.location.href = 'thanhtoan.html';
    });

    // Áp dụng mã khuyến mãi
    $(document).on('click', '.btn-outline-primary:contains("Áp dụng")', function() {
        const maKhuyenMai = $(this).siblings('input').val().trim();
        if (!maKhuyenMai) {
            hienThiThongBao('Vui lòng nhập mã khuyến mãi', 'warning');
            return;
        }

        if (kiemTraMaKhuyenMai(maKhuyenMai)) {
            apDungMaKhuyenMai(maKhuyenMai);
        } else {
            hienThiThongBao('Mã khuyến mãi không hợp lệ', 'error');
        }
    });

    // Tiếp tục mua sắm
    $(document).on('click', '.btn-outline-primary:contains("Tiếp tục")', function() {
        window.location.href = 'sach.html';
    });

    // Lưu giỏ hàng
    $(document).on('click', '.btn-outline-secondary:contains("Lưu")', function() {
        const gioHang = layGioTuKhoLuu();
        if (gioHang.length > 0) {
            localStorage.setItem('cartSavedAt', new Date().toISOString());
            hienThiThongBao('Giỏ hàng của bạn đã được lưu', 'success');
        }
    });
}

// ============================================
// HÀM HỖ TRỢ
// ============================================

/**
 * Cập nhật hiển thị giỏ hàng
 */
function capNhatHienThiGio() {
    const gioHang = layGioTuKhoLuu();
    const badgeGio = $('.badge');
    
    if (badgeGio.length) {
        badgeGio.text(gioHang.length);
    }
}

/**
 * Kiểm tra mã khuyến mãi
 */
function kiemTraMaKhuyenMai(ma) {
    const maHopLe = ['SAVE10', 'SAVE20', 'WELCOME50'];
    return maHopLe.includes(ma.toUpperCase());
}

/**
 * Áp dụng mã khuyến mãi
 */
function apDungMaKhuyenMai(ma) {
    const giamGia = {
        'SAVE10': 0.10,
        'SAVE20': 0.20,
        'WELCOME50': 0.50
    };

    const mucGiam = giamGia[ma.toUpperCase()] || 0;
    
    if (mucGiam > 0) {
        const phanTramGiam = Math.round(mucGiam * 100);
        hienThiThongBao(`Mã khuyến mãi "${ma}" đã được áp dụng - Giảm ${phanTramGiam}%`, 'success');
        
        setTimeout(() => {
            tinhToanVaHienThiTong();
        }, 500);
    }
}

/**
 * Cập nhật số lượng trên badge
 */
function cap_nhat_so_luong_gio(dem) {
    const badge = $('.badge');
    if (badge.length) {
        badge.text(dem);
    }
}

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