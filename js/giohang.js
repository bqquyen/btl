// Khi trang giỏ hàng đã sẵn sàng, khởi tạo dữ liệu và thiết lập các sự kiện
$(document).ready(function() {
    'use strict';
    // Gọi hàm khởi tạo trang giỏ hàng
    khoiTaoTrangGio();
    // Thiết lập các sự kiện xử lý trên giỏ hàng
    thietLapXuLySuKienGio();
    // Cập nhật hiển thị số lượng trên badge giỏ hàng
    capNhatHienThiGio();
});

// Hàm này khởi tạo trang giỏ hàng: tải danh sách và tính tổng tiền
function khoiTaoTrangGio() {
    taiDanhSachGio();
    tinhToanVaHienThiTong();
}

// Hàm này tải danh sách sản phẩm trong giỏ hàng từ LocalStorage và hiển thị lên giao diện
function taiDanhSachGio() {
    const gioHang = layGioTuKhoLuu();
    if (gioHang.length === 0) {
        hienThiGioRong();
    } else {
        hienThiMucGio(gioHang);
    }
}

// Hàm này lấy dữ liệu giỏ hàng từ LocalStorage, nếu không có thì trả về mảng rỗng
function layGioTuKhoLuu() {
    const gioHang = localStorage.getItem('bookstoreCart');
    return gioHang ? JSON.parse(gioHang) : [];
}

// Hàm này lưu dữ liệu giỏ hàng xuống LocalStorage dưới dạng JSON
function luuGioVaoKho(gioHang) {
    localStorage.setItem('bookstoreCart', JSON.stringify(gioHang));
}

// Hàm này hiển thị thông báo giỏ hàng trống khi không có sản phẩm nào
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

// Hàm này hiển thị danh sách các mục trong giỏ hàng dưới dạng các hàng trong bảng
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

// Hàm này tính toán tổng tiền, phí vận chuyển và hiển thị lên giao diện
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

// Hàm này định dạng số tiền thành chuẩn tiền tệ Việt Nam (VND)
function dinh_dang_tien(soTien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(soTien);
}

// Hàm này thiết lập tất cả các sự kiện xử lý trên trang giỏ hàng
function thietLapXuLySuKienGio() {
    // Xử lý nút giảm số lượng sản phẩm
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
    // Xử lý nút tăng số lượng sản phẩm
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
    // Xử lý thay đổi số lượng trực tiếp từ ô input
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
    // Xử lý nút xóa một sản phẩm khỏi giỏ hàng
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
    // Xử lý nút cập nhật giỏ hàng
    $(document).on('click', '.btn-outline-secondary:contains("Cập nhật")', function() {
        tinhToanVaHienThiTong();
        hienThiThongBao('Giỏ hàng đã được cập nhật', 'success');
    });
    // Xử lý nút thanh toán, kiểm tra giỏ hàng trước khi chuyển trang
    $(document).on('click', '.btn-primary:contains("Thanh toán")', function() {
        const gioHang = layGioTuKhoLuu();
        if (gioHang.length === 0) {
            hienThiThongBao('Giỏ hàng của bạn đang trống', 'warning');
            return;
        }
        window.location.href = 'thanhtoan.html';
    });
    // Xử lý nút áp dụng mã khuyến mãi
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
    // Xử lý nút tiếp tục mua sắm
    $(document).on('click', '.btn-outline-primary:contains("Tiếp tục")', function() {
        window.location.href = 'sach.html';
    });
    // Xử lý nút lưu giỏ hàng vào LocalStorage
    $(document).on('click', '.btn-outline-secondary:contains("Lưu")', function() {
        const gioHang = layGioTuKhoLuu();
        if (gioHang.length > 0) {
            localStorage.setItem('cartSavedAt', new Date().toISOString());
            hienThiThongBao('Giỏ hàng của bạn đã được lưu', 'success');
        }
    });
}

// Hàm này cập nhật số lượng hiển thị trên badge của giỏ hàng
function capNhatHienThiGio() {
    const gioHang = layGioTuKhoLuu();
    const badgeGio = $('.badge');
    if (badgeGio.length) {
        badgeGio.text(gioHang.length);
    }
}

// Hàm này kiểm tra mã khuyến mãi có hợp lệ không (nằm trong danh sách mã cho phép)
function kiemTraMaKhuyenMai(ma) {
    const maHopLe = ['SAVE10', 'SAVE20', 'WELCOME50'];
    return maHopLe.includes(ma.toUpperCase());
}

// Hàm này áp dụng mã khuyến mãi và hiển thị phần trăm giảm giá tương ứng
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

// Hàm này cập nhật số lượng hiển thị trên badge giỏ hàng với tham số đếm đầu vào
function cap_nhat_so_luong_gio(dem) {
    const badge = $('.badge');
    if (badge.length) {
        badge.text(dem);
    }
}

// Hàm này hiển thị thông báo dạng alert popup ở góc phải màn hình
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