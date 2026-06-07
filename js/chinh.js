// Khi trang đã sẵn sàng, gọi lần lượt các hàm khởi tạo chức năng chính
$(document).ready(function() {
    'use strict';
    khoiTaoGioHang();
    khoiTaoTheSach();
    khoiTaoBoLoc();
    khoiTaoOtimKiem();
    khoiTaoNutSoLuong();
    khoiTaoYeuThich();
    khoiTaoHieuUngCuon();
});

// Hàm này khởi tạo các sự kiện cho giỏ hàng: thêm sản phẩm, xóa sản phẩm khỏi giỏ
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

// Hàm này lấy dữ liệu giỏ hàng từ LocalStorage
function layGioHang() {
    const gioHang = localStorage.getItem('bookstoreCart');
    return gioHang ? JSON.parse(gioHang) : [];
}

// Hàm này lưu dữ liệu giỏ hàng xuống LocalStorage
function luuGioHang(gioHang) {
    localStorage.setItem('bookstoreCart', JSON.stringify(gioHang));
}

// Hàm này thêm một sản phẩm vào giỏ hàng với thông tin tiêu đề và giá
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

// Hàm này xóa một sản phẩm khỏi giỏ hàng dựa vào ID
function xoaKhoiGio(idItem) {
    let gioHang = layGioHang();
    gioHang = gioHang.filter(item => item.id !== idItem);
    luuGioHang(gioHang);
    capNhatSoLuongGio(gioHang.length);
}

// Hàm này cập nhật số lượng hiển thị trên badge giỏ hàng
function capNhatSoLuongGio(dem) {
    $('.badge').text(dem);
}

// Hàm này tính tổng tiền của tất cả sản phẩm trong giỏ hàng từ các hàng trên bảng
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

// Hàm này khởi tạo hiệu ứng hover cho thẻ sách và sự kiện click nút xem chi tiết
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
    });
}

// Hàm này hiển thị đánh giá dạng sao dựa trên số điểm đầu vào (từ 0 đến 5)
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

// Hàm này khởi tạo các sự kiện cho bộ lọc sản phẩm: checkbox, thanh kéo, dropdown sắp xếp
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

// Hàm này áp dụng bộ lọc dựa trên thể loại và giá đã chọn, sau đó ghi log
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

// Hàm này sắp xếp sản phẩm theo tiêu chí được chọn và ghi log
function sapXepSanPham(sapXepTheo) {
    console.log('Sorting by:', sapXepTheo);
}

// Hàm này khởi tạo sự kiện tìm kiếm: kiểm tra form submit và nhập liệu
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
        }
    });
}

// Hàm này khởi tạo các nút tăng/giảm số lượng sản phẩm trong giỏ hàng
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

// Hàm này cập nhật tổng tiền hiển thị trong giỏ hàng sau khi thay đổi số lượng
function capNhatHienThiGio() {
    const tong = tinhTongGioHang();
    $('.h4.text-primary').text(tong.toLocaleString('vi-VN') + ' VNĐ');
}

// Hàm này khởi tạo sự kiện thêm/xóa yêu thích cho nút yêu thích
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

// Hàm này thêm một sản phẩm vào danh sách yêu thích trong LocalStorage
function themVaoYeuThich(tieuDe) {
    let dsYeuThich = localStorage.getItem('wishlist') || '[]';
    dsYeuThich = JSON.parse(dsYeuThich);
    if (!dsYeuThich.includes(tieuDe)) {
        dsYeuThich.push(tieuDe);
        localStorage.setItem('wishlist', JSON.stringify(dsYeuThich));
    }
}

// Hàm này xóa một sản phẩm khỏi danh sách yêu thích trong LocalStorage
function xoaKhoiYeuThich(tieuDe) {
    let dsYeuThich = localStorage.getItem('wishlist') || '[]';
    dsYeuThich = JSON.parse(dsYeuThich);
    dsYeuThich = dsYeuThich.filter(item => item !== tieuDe);
    localStorage.setItem('wishlist', JSON.stringify(dsYeuThich));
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

// Hàm này khởi tạo hiệu ứng cuộn trang: nút cuộn lên đầu và hiệu ứng fadeIn cho thẻ sách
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

// Hàm này kiểm tra xem một phần tử HTML có nằm trong vùng nhìn thấy của trình duyệt không
function laPhanTuTrongViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Hàm này kiểm tra định dạng email có hợp lệ không
function kiemTraEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Hàm này kiểm tra định dạng số điện thoại Việt Nam (bắt đầu bằng 0 hoặc +84)
function kiemTraDienThoai(dienThoai) {
    const re = /^(0|\+84)[0-9]{9,10}$/;
    return re.test(dienThoai);
}

// Hàm này kiểm tra tất cả các trường input, textarea, select trong một form có được điền đầy đủ không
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

// Hàm này kiểm tra độ mạnh của mật khẩu: có chữ hoa, chữ thường, số và tối thiểu 8 ký tự
function kiemTraMatKhau(matKhau) {
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return re.test(matKhau);
}

// Hàm này định dạng số tiền thành chuẩn tiền tệ Việt Nam (VND)
function dinhDangTien(soTien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(soTien);
}

// Hàm này tạo một phiên bản debounce của hàm được truyền vào, giúp trì hoãn thực thi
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

// Hàm này kiểm tra xem thiết bị hiện tại có phải là thiết bị di động không
function laThietBiDiDong() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Hàm này lấy giá trị của một tham số từ URL hiện tại
function layThamSoUrl(thongSo) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(thongSo);
}

// Hàm này lưu một tùy chọn xuống LocalStorage với tiền tố "pref_"
function luuTuyChon(khoa, giaTri) {
    localStorage.setItem(`pref_${khoa}`, JSON.stringify(giaTri));
}

// Hàm này lấy một tùy chọn từ LocalStorage dựa vào tên khóa
function layTuyChon(khoa) {
    const giaTri = localStorage.getItem(`pref_${khoa}`);
    return giaTri ? JSON.parse(giaTri) : null;
}

// Hàm này theo dõi sự kiện xem sản phẩm và ghi log
function theoDoiXemSanPham(idSanPham) {
    console.log('Product viewed:', idSanPham);
}

// Hàm này theo dõi sự kiện thao tác với giỏ hàng (thêm/xóa) và ghi log
function theoDoiSuKienGio(hanhDong, idSanPham) {
    console.log('Cart event:', hanhDong, idSanPham);
}

// Hàm này theo dõi sự kiện xem trang và ghi log
function theoDoiXemTrang(trang) {
    console.log('Page viewed:', trang);
}

// Xử lý lỗi AJAX toàn cục: hiển thị thông báo lỗi cho người dùng
$(document).ajaxError(function(event, jqxhr, settings, thrownError) {
    hienThiThongBao('Có lỗi xảy ra. Vui lòng thử lại!', 'error');
    console.error('AJAX Error:', thrownError);
});

// Lắng nghe lỗi JavaScript toàn cục và ghi log
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

// Thông báo ứng dụng đã tải thành công
console.log('BookStore application loaded successfully');