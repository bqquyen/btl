// ======================== TIỆN ÍCH ========================

// Định dạng số tiền VND
function dinh_dang_tien(so_tien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(so_tien);
}

// ======================== GIỚI HẠN KÝ TỰ ========================

// Tự động thêm maxlength="50" cho tất cả input dạng text/email/password/search (trừ textarea)
function tu_dong_gioi_han_50_ky_tu() {
    $('input[type="text"], input[type="email"], input[type="password"], input[type="search"], input.search-input').each(function() {
        if (!$(this).attr('maxlength')) {
            $(this).attr('maxlength', '50');
        }
    });
}

// Tạo chuỗi sao đánh giá ★☆
function tao_sao(diem) {
    let sao = '';
    for (let i = 1; i <= 5; i++) {
        sao += i <= diem ? '★' : '☆';
    }
    return sao;
}

// Lấy tham số từ URL
function lay_tham_so_url(ten) {
    const url_params = new URLSearchParams(window.location.search);
    return url_params.get(ten);
}

// Tìm sách theo ID
function tim_sach_theo_id(id) {
    return DU_LIEU_SACH.find(s => s.id === parseInt(id));
}

// ======================== GIỎ HÀNG ========================

// Lấy giỏ hàng từ localStorage
function lay_gio_hang() {
    return JSON.parse(localStorage.getItem('nhasachmay_cart') || '[]');
}

// Lưu giỏ hàng vào localStorage
function luu_gio_hang(gio_hang) {
    localStorage.setItem('nhasachmay_cart', JSON.stringify(gio_hang));
}

// Cập nhật số lượng hiển thị trên badge giỏ hàng
function cap_nhat_so_luong_gio() {
    const gio_hang = lay_gio_hang();
    const tong = gio_hang.reduce((sum, item) => sum + item.so_luong, 0);
    $('.cart-badge').text(tong);
    if (tong > 0) {
        $('.cart-badge').show();
    } else {
        $('.cart-badge').hide();
    }
}

// Thêm sản phẩm vào giỏ hàng
function them_vao_gio(id, so_luong) {
    const sach = tim_sach_theo_id(id);
    if (!sach) return;
    
    let gio_hang = lay_gio_hang();
    const index = gio_hang.findIndex(item => item.id === id);
    so_luong = so_luong || 1;
    
    if (index >= 0) {
        gio_hang[index].so_luong += so_luong;
    } else {
        gio_hang.push({
            id: sach.id,
            tieu_de: sach.tieu_de,
            tac_gia: sach.tac_gia,
            gia: sach.gia,
            anh: sach.anh,
            so_luong: so_luong
        });
    }
    
    luu_gio_hang(gio_hang);
    cap_nhat_so_luong_gio();
    hien_thi_toast('success', 'Đã thêm vào giỏ', `${sach.tieu_de} đã được thêm!`);
}

// Xóa sản phẩm khỏi giỏ hàng
function xoa_khoi_gio(id) {
    let gio_hang = lay_gio_hang();
    gio_hang = gio_hang.filter(item => item.id !== id);
    luu_gio_hang(gio_hang);
    cap_nhat_so_luong_gio();
}

// Cập nhật số lượng sản phẩm trong giỏ
function cap_nhat_so_luong(id, so_luong) {
    let gio_hang = lay_gio_hang();
    const index = gio_hang.findIndex(item => item.id === id);
    if (index >= 0) {
        if (so_luong <= 0) {
            gio_hang.splice(index, 1);
        } else {
            gio_hang[index].so_luong = so_luong;
        }
    }
    luu_gio_hang(gio_hang);
    cap_nhat_so_luong_gio();
}

// Tính tổng tiền giỏ hàng
function tinh_tong_gio_hang() {
    const gio_hang = lay_gio_hang();
    return gio_hang.reduce((sum, item) => sum + (item.gia * item.so_luong), 0);
}

// ======================== YÊU THÍCH ========================

// Lấy danh sách yêu thích từ localStorage
function lay_yeu_thich() {
    return JSON.parse(localStorage.getItem('nhasachmay_wishlist') || '[]');
}

// Lưu danh sách yêu thích
function luu_yeu_thich(ds) {
    localStorage.setItem('nhasachmay_wishlist', JSON.stringify(ds));
}

// Kiểm tra đã yêu thích chưa
function da_yeu_thich(id) {
    const ds = lay_yeu_thich();
    return ds.includes(id);
}

// Thêm vào yêu thích
function them_yeu_thich(id) {
    let ds = lay_yeu_thich();
    if (!ds.includes(id)) {
        ds.push(id);
        luu_yeu_thich(ds);
        cap_nhat_so_luong_yeu_thich();
        hien_thi_toast('success', 'Đã thêm', 'Sản phẩm đã được lưu vào yêu thích!');
        return true;
    }
    return false;
}

// Bỏ yêu thích
function bo_yeu_thich(id) {
    let ds = lay_yeu_thich();
    ds = ds.filter(i => i !== id);
    luu_yeu_thich(ds);
    cap_nhat_so_luong_yeu_thich();
    hien_thi_toast('info', 'Đã bỏ', 'Sản phẩm đã xóa khỏi yêu thích.');
}

// Cập nhật số lượng yêu thích
function cap_nhat_so_luong_yeu_thich() {
    const ds = lay_yeu_thich();
    $('.wishlist-badge').text(ds.length);
    if (ds.length > 0) {
        $('.wishlist-badge').show();
    } else {
        $('.wishlist-badge').hide();
    }
}

// ======================== ĐỘ MẠNH MẬT KHẨU ========================

// Kiểm tra độ mạnh mật khẩu, trả về {diem: 0-100, nhan: 'yếu'/'trung bình'/'mạnh'/'rất mạnh'}
function kiem_tra_do_manh_mat_khau(mat_khau) {
    var diem = 0;
    var nhan = '';
    var mau = '';
    
    if (!mat_khau) {
        return { diem: 0, nhan: '', mau: 'transparent' };
    }
    
    // 1. Độ dài (tối đa 30 điểm)
    diem += Math.min(30, mat_khau.length * 5);
    
    // 2. Có chữ hoa (10 điểm)
    if (/[A-Z]/.test(mat_khau)) diem += 10;
    
    // 3. Có chữ thường (10 điểm)
    if (/[a-z]/.test(mat_khau)) diem += 10;
    
    // 4. Có số (10 điểm)
    if (/[0-9]/.test(mat_khau)) diem += 10;
    
    // 5. Có ký tự đặc biệt (15 điểm)
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(mat_khau)) diem += 15;
    
    // 6. Độ dài trên 12 (10 điểm)
    if (mat_khau.length >= 12) diem += 10;
    
    // 7. Kết hợp cả 4 loại (15 điểm bonus)
    if (/[A-Z]/.test(mat_khau) && /[a-z]/.test(mat_khau) && /[0-9]/.test(mat_khau) && /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(mat_khau)) {
        diem += 15;
    }
    
    // Giới hạn tối đa 100
    diem = Math.min(100, diem);
    
    // Phân loại
    if (diem < 30) {
        nhan = 'Yếu';
        mau = '#e63946'; // đỏ
    } else if (diem < 60) {
        nhan = 'Trung bình';
        mau = '#ffb703'; // vàng
    } else if (diem < 80) {
        nhan = 'Mạnh';
        mau = '#2a9d8f'; // xanh lá
    } else {
        nhan = 'Rất mạnh';
        mau = '#1b7a6e'; // xanh lá đậm
    }
    
    return { diem: diem, nhan: nhan, mau: mau };
}

// Gắn sự kiện kiểm tra mật khẩu real-time
function gan_kiem_tra_mat_khau(bo_chon_input) {
    $(bo_chon_input).on('input', function() {
        var mk = $(this).val();
        var $wrapper = $(this).closest('.password-wrapper');
        var $bar = $wrapper.find('.pw-strength-bar');
        var $label = $wrapper.find('.pw-strength-label');
        var $container = $wrapper.find('.pw-strength-container');
        
        if ($container.length === 0) {
            // Tạo thanh độ mạnh nếu chưa có
            $wrapper.append(
                '<div class="pw-strength-container" style="margin-top:8px;">' +
                    '<div class="pw-strength-bar-bg">' +
                        '<div class="pw-strength-bar" style="width:0%;background:transparent;"></div>' +
                    '</div>' +
                    '<span class="pw-strength-label" style="font-size:0.75rem;font-weight:600;"></span>' +
                '</div>'
            );
        }
        
        var ket_qua = kiem_tra_do_manh_mat_khau(mk);
        $bar = $wrapper.find('.pw-strength-bar');
        $label = $wrapper.find('.pw-strength-label');
        
        if (mk.length === 0) {
            $bar.css({ width: '0%', background: 'transparent' });
            $label.text('');
        } else {
            $bar.css({ width: ket_qua.diem + '%', background: ket_qua.mau });
            $label.text('Độ mạnh: ' + ket_qua.nhan).css('color', ket_qua.mau);
        }
    });
}

// ======================== TOAST ========================

// Hiển thị thông báo toast
function hien_thi_toast(loai, tieu_de, noi_dung) {
    const icons = {
        success: 'bi-check-circle-fill',
        error: 'bi-x-circle-fill',
        warning: 'bi-exclamation-triangle-fill',
        info: 'bi-info-circle-fill'
    };
    
    const $toast = $(`
        <div class="toast ${loai}">
            <div class="toast-icon"><i class="bi ${icons[loai]}"></i></div>
            <div class="toast-content">
                <h6>${tieu_de}</h6>
                <p>${noi_dung}</p>
            </div>
            <button class="toast-close">&times;</button>
        </div>
    `);
    
    let $container = $('.toast-container');
    if (!$container.length) {
        $container = $('<div class="toast-container"></div>').appendTo('body');
    }
    
    $container.append($toast);
    
    setTimeout(() => {
        $toast.css('animation', 'slideOutRight 0.3s ease forwards');
        setTimeout(() => $toast.remove(), 300);
    }, 3500);
    
    $toast.find('.toast-close').click(function() {
        $toast.css('animation', 'slideOutRight 0.3s ease forwards');
        setTimeout(() => $toast.remove(), 300);
    });
}

// ======================== FORM ========================

// Kiểm tra form có hợp lệ không
function kiem_tra_form(bo_chon) {
    let hop_le = true;
    $(bo_chon + ' [required]').each(function() {
        const $input = $(this);
        const gia_tri = $input.val().trim();
        
        $input.removeClass('is-invalid');
        $input.siblings('.invalid-feedback').remove();
        
        if (!gia_tri) {
            $input.addClass('is-invalid');
            const ten = $input.attr('placeholder') || $input.prev('label').text() || 'Trường này';
            $input.after(`<div class="invalid-feedback">${ten} không được để trống</div>`);
            hop_le = false;
        }
        
        if ($input.attr('type') === 'email' && gia_tri) {
            // Kiểm tra email đúng chuẩn: phải có @, tên miền hợp lệ (xxx@yyy.zzz)
            var regex_email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!regex_email.test(gia_tri)) {
                $input.addClass('is-invalid');
                $input.after(`<div class="invalid-feedback">Email không hợp lệ (VD: email@example.com)</div>`);
                hop_le = false;
            }
        }
        
        if ($input.attr('type') === 'tel' && gia_tri) {
            if (!/^[0-9]{10,11}$/.test(gia_tri.replace(/\s/g, ''))) {
                $input.addClass('is-invalid');
                $input.after(`<div class="invalid-feedback">Số điện thoại không hợp lệ</div>`);
                hop_le = false;
            }
        }
        
        if ($input.attr('type') === 'password' && gia_tri) {
            if (gia_tri.length < 8) {
                $input.addClass('is-invalid');
                $input.after(`<div class="invalid-feedback">Mật khẩu phải có ít nhất 8 ký tự</div>`);
                hop_le = false;
            }
        }
    });
    
    return hop_le;
}

// ======================== HIỂN THỊ SẢN PHẨM ========================

// Hiển thị danh sách sách dạng lưới
function hien_thi_danh_sach_sach(sach, bo_chon) {
    let html = '';
    
    sach.forEach(s => {
        const sao = tao_sao(s.danh_gia);
        const text_gia = dinh_dang_tien(s.gia);
        const co_giam_gia = s.gia_goc && s.gia_goc > s.gia;
        const da_yt = da_yeu_thich(s.id);
        const anh_path = lay_anh(s.anh);
        
        html += `
            <div class="product-card" data-id="${s.id}">
                    <div class="product-image">
                        <img src="${anh_path}" alt="${s.tieu_de}" loading="lazy">
                        <span class="price-badge">${text_gia}</span>
                        <button class="wishlist-btn ${da_yt ? 'active' : ''}" data-id="${s.id}" title="Yêu thích">
                            <i class="bi ${da_yt ? 'bi-heart-fill' : 'bi-heart'}"></i>
                        </button>
                        <div class="product-badges">
                            ${s.moi ? '<span class="product-badge new">MỚI</span>' : ''}
                            ${s.ban_chay ? '<span class="product-badge hot">BÁN CHẠY</span>' : ''}
                        </div>
                    </div>
                    <div class="product-info" onclick="window.location.href='${typeof DUONG_DAN_GOC !== 'undefined' ? '' : 'pages/'}chitietsach.html?id=${s.id}'">
                    <span class="product-category">${s.the_loai}</span>
                    <h3 class="product-title">${s.tieu_de}</h3>
                    <p class="product-author">${s.tac_gia}</p>
                    <div class="product-rating">
                        <span class="stars">${sao}</span>
                        <span class="reviews">(${s.danh_gia_so})</span>
                    </div>
                    <p class="product-price">
                        ${text_gia}
                        ${co_giam_gia ? `<span class="original-price">${dinh_dang_tien(s.gia_goc)}</span>` : ''}
                    </p>
                    <p class="product-description">${s.mo_ta.substring(0, 80)}...</p>
                    <div class="product-actions">
                        <button class="btn btn-view-detail" onclick="event.stopPropagation(); window.location.href='${typeof DUONG_DAN_GOC !== 'undefined' ? '' : 'pages/'}chitietsach.html?id=${s.id}'">
                            <i class="bi bi-eye"></i> Xem
                        </button>
                        <button class="btn btn-add-cart" onclick="event.stopPropagation(); them_vao_gio(${s.id})">
                            <i class="bi bi-cart-plus"></i> Giỏ
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    $(bo_chon).html(html);
}

// ======================== HIỂN THỊ SẢN PHẨM DẠNG SCROLL TRACK ========================

// Hiển thị danh sách sách dạng scroll track (cho carousel tự động chạy)
function hien_thi_danh_sach_sach_track(sach, bo_chon) {
    let html = '';
    
    // Nhân đôi danh sách để tạo hiệu ứng vô tận
    let sachNhanDoi = sach.concat(sach);
    
    sachNhanDoi.forEach(s => {
        const sao = tao_sao(s.danh_gia);
        const text_gia = dinh_dang_tien(s.gia);
        const co_giam_gia = s.gia_goc && s.gia_goc > s.gia;
        const da_yt = da_yeu_thich(s.id);
        const anh_path = lay_anh(s.anh);
        
        html += `
            <div class="track-card" data-id="${s.id}">
                    <div class="track-card-image">
                        <img src="${anh_path}" alt="${s.tieu_de}" loading="lazy">
                        <span class="price-badge">${text_gia}</span>
                        <button class="wishlist-btn ${da_yt ? 'active' : ''}" data-id="${s.id}" title="Yêu thích">
                            <i class="bi ${da_yt ? 'bi-heart-fill' : 'bi-heart'}"></i>
                        </button>
                        <div class="product-badges">
                            ${s.moi ? '<span class="product-badge new">MỚI</span>' : ''}
                            ${s.ban_chay ? '<span class="product-badge hot">BÁN CHẠY</span>' : ''}
                        </div>
                    </div>
                    <div class="track-card-info" onclick="window.location.href='${typeof DUONG_DAN_GOC !== 'undefined' ? '' : 'pages/'}chitietsach.html?id=${s.id}'">
                    <span class="product-category">${s.the_loai}</span>
                    <h3 class="product-title">${s.tieu_de}</h3>
                    <p class="product-author">${s.tac_gia}</p>
                    <div class="product-rating">
                        <span class="stars">${sao}</span>
                        <span class="reviews">(${s.danh_gia_so})</span>
                    </div>
                    <p class="product-price">
                        ${text_gia}
                        ${co_giam_gia ? `<span class="original-price">${dinh_dang_tien(s.gia_goc)}</span>` : ''}
                    </p>
                    <div class="product-actions">
                        <button class="btn btn-view-detail" onclick="event.stopPropagation(); window.location.href='${typeof DUONG_DAN_GOC !== 'undefined' ? '' : 'pages/'}chitietsach.html?id=${s.id}'">
                            <i class="bi bi-eye"></i> Xem
                        </button>
                        <button class="btn btn-add-cart" onclick="event.stopPropagation(); them_vao_gio(${s.id})">
                            <i class="bi bi-cart-plus"></i> Giỏ
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    $(bo_chon).html(html);
}

// ======================== TÌM KIẾM ========================

// Tìm kiếm sách theo từ khóa
function tim_kiem(tu_khoa) {
    tu_khoa = tu_khoa.toLowerCase().trim();
    if (!tu_khoa) return DU_LIEU_SACH;
    
    return DU_LIEU_SACH.filter(s => 
        s.tieu_de.toLowerCase().includes(tu_khoa) ||
        s.tac_gia.toLowerCase().includes(tu_khoa) ||
        s.the_loai.toLowerCase().includes(tu_khoa)
    );
}

// ======================== KHỞI TẠO ========================

$(document).ready(function() {
    // Đánh dấu đã khởi tạo (dùng cho flash prevention)
    document.body.classList.add('initialized');
    
    // Cập nhật số lượng
    cap_nhat_so_luong_gio();
    cap_nhat_so_luong_yeu_thich();
    
    // Tự động giới hạn 50 ký tự cho tất cả input text/email/password/search
    tu_dong_gioi_han_50_ky_tu();
    
    // Gắn kiểm tra độ mạnh mật khẩu cho tất cả input password
    gan_kiem_tra_mat_khau('input[type="password"]');
    
    // Ẩn preload sau 0.3s
    setTimeout(() => {
        $('.page-loader').addClass('hidden');
        setTimeout(() => $('.page-loader').remove(), 400);
    }, 300);
    
    // Nút cuộn lên đầu
    const $scroll_btn = $('<button class="scroll-top-btn" title="Lên đầu trang"><i class="bi bi-arrow-up"></i></button>').appendTo('body');
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $scroll_btn.addClass('show');
        } else {
            $scroll_btn.removeClass('show');
        }
    });
    
    $scroll_btn.click(function() {
        $('html, body').animate({ scrollTop: 0 }, 400);
    });
    
    // Toggle menu mobile
    $(document).on('click', '.mobile-toggle', function() {
        $('.mobile-menu').addClass('open');
        $('.mobile-menu-overlay').addClass('open');
    });
    
    $(document).on('click', '.mobile-menu-close, .mobile-menu-overlay', function() {
        $('.mobile-menu').removeClass('open');
        $('.mobile-menu-overlay').removeClass('open');
    });
    
    // Toggle hiện/ẩn mật khẩu
    $(document).on('click', '.password-toggle', function() {
        const $input = $(this).siblings('input');
        const type = $input.attr('type');
        $input.attr('type', type === 'password' ? 'text' : 'password');
        $(this).toggleClass('bi-eye bi-eye-slash');
    });
    
    // Click nút yêu thích trên card sản phẩm
    $(document).on('click', '.wishlist-btn', function(e) {
        e.stopPropagation();
        
        if (!localStorage.getItem('nhasachmay_user')) {
            const duongDanGoc = typeof DUONG_DAN_GOC !== 'undefined' ? DUONG_DAN_GOC : 'pages/';
            window.location.href = duongDanGoc + 'dangnhap.html';
            return;
        }
        
        const id = parseInt($(this).data('id'));
        const $btn = $(this);
        
        if (da_yeu_thich(id)) {
            bo_yeu_thich(id);
            $btn.removeClass('active').find('i').attr('class', 'bi bi-heart');
        } else {
            them_yeu_thich(id);
            $btn.addClass('active').find('i').attr('class', 'bi bi-heart-fill');
        }
    });
    
    // Gợi ý tìm kiếm
    let timeout_search = null;
    $(document).on('input', '.search-input', function() {
        const $input = $(this);
        const $container = $input.closest('.search-container');
        const $suggestions = $container.find('.search-suggestions');
        const tu_khoa = $input.val().trim();
        
        clearTimeout(timeout_search);
        
        if (tu_khoa.length < 1) {
            $suggestions.removeClass('active');
            return;
        }
        
        timeout_search = setTimeout(function() {
            const ket_qua = tim_kiem(tu_khoa).slice(0, 5);
            
            if (ket_qua.length > 0) {
                let html = '';
                ket_qua.forEach(s => {
                    html += `
                        <div class="suggestion-item" onclick="window.location.href='${typeof DUONG_DAN_GOC !== 'undefined' ? '' : 'pages/'}chitietsach.html?id=${s.id}'">
                            <img src="${lay_anh(s.anh)}" alt="${s.tieu_de}" class="suggestion-img">
                            <div class="suggestion-info">
                                <h6>${s.tieu_de}</h6>
                                <small>${s.tac_gia} · ${s.the_loai}</small>
                            </div>
                            <span class="suggestion-price">${dinh_dang_tien(s.gia)}</span>
                        </div>
                    `;
                });
                $suggestions.html(html).addClass('active');
            } else {
                $suggestions.html('<div class="suggestion-item" style="justify-content:center;color:var(--gray-500);">Không tìm thấy kết quả</div>').addClass('active');
            }
        }, 300);
    });
    
    // Ẩn gợi ý khi click ra ngoài
    $(document).click(function(e) {
        if (!$(e.target).closest('.search-container').length) {
            $('.search-suggestions').removeClass('active');
        }
    });
    
    // Submit form
    $(document).on('submit', '.needs-validation', function(e) {
        if (!kiem_tra_form(this)) {
            e.preventDefault();
            $(this).find('.is-invalid').first().focus();
            return false;
        }
    });
    
    // Submit form tìm kiếm
    $(document).on('submit', '.search-form', function(e) {
        e.preventDefault();
        const tu_khoa = $(this).find('.search-input').val().trim();
        if (tu_khoa) {
            const duongDanGoc = typeof DUONG_DAN_GOC !== 'undefined' ? DUONG_DAN_GOC : 'pages/';
            window.location.href = duongDanGoc + 'sach.html?tim_kiem=' + encodeURIComponent(tu_khoa);
        }
    });
    
    // Dark Mode toggle + đổi logo
    function cap_nhat_logo_dark() {
        const isDark = $('body').hasClass('dark-mode');
        $('.logo-link img, .footer-brand img').each(function() {
            const src = $(this).attr('src');
            if (isDark && !src.includes('logo(dark)')) {
                $(this).attr('src', src.replace('logo.png', 'logo(dark).png'));
            } else if (!isDark && src.includes('logo(dark)')) {
                $(this).attr('src', src.replace('logo(dark).png', 'logo.png'));
            }
        });
    }
    
    if (localStorage.getItem('nhasachmay_darkmode') === 'true') {
        $('body').addClass('dark-mode');
        $('#btnDarkMode i').attr('class', 'bi bi-sun');
    }
    cap_nhat_logo_dark();
    
    $(document).on('click', '#btnDarkMode', function() {
        $('body').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        localStorage.setItem('nhasachmay_darkmode', isDark);
        $(this).find('i').attr('class', isDark ? 'bi bi-sun' : 'bi bi-moon-stars');
        cap_nhat_logo_dark();
    });
    
    // Đồng bộ dark mode giữa các tab
    $(window).on('storage', function(e) {
        if (e.originalEvent.key === 'nhasachmay_darkmode') {
            const isDark = e.originalEvent.newValue === 'true';
            $('body').toggleClass('dark-mode', isDark);
            $('#btnDarkMode i').attr('class', isDark ? 'bi bi-sun' : 'bi bi-moon-stars');
            cap_nhat_logo_dark();
        }
    });
});
