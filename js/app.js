// Hàm này dùng để định dạng số tiền thành chuẩn tiền tệ Việt Nam (VND)
function dinh_dang_tien(so_tien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(so_tien);
}

// Hàm này tự động giới hạn độ dài nhập liệu của các ô input xuống tối đa 50 ký tự
function tu_dong_gioi_han_50_ky_tu() {
    $('input[type="text"], input[type="email"], input[type="tel"], input[type="password"], input[type="search"], input.search-input').each(function() {
        if (!$(this).attr('maxlength')) {
            $(this).attr('maxlength', '50');
        }
    });
}

// Hàm này tạo chuỗi sao đánh giá dạng ★ và ☆ dựa trên số điểm đầu vào
function tao_sao(diem) {
    let sao = '';
    for (let i = 1; i <= 5; i++) {
        sao += i <= diem ? '★' : '☆';
    }
    return sao;
}

// Hàm này lấy giá trị của một tham số từ URL hiện tại trên thanh địa chỉ
function lay_tham_so_url(ten) {
    const url_params = new URLSearchParams(window.location.search);
    return url_params.get(ten);
}

// Hàm này tìm kiếm một cuốn sách trong danh sách DU_LIEU_SACH dựa vào ID
function tim_sach_theo_id(id) {
    return DU_LIEU_SACH.find(s => s.id === parseInt(id));
}

// Hàm này lấy dữ liệu giỏ hàng từ LocalStorage, nếu không có thì trả về mảng rỗng
function lay_gio_hang() {
    return JSON.parse(localStorage.getItem('nhasachmay_cart') || '[]');
}

// Hàm này lưu dữ liệu giỏ hàng xuống LocalStorage dưới dạng JSON
function luu_gio_hang(gio_hang) {
    localStorage.setItem('nhasachmay_cart', JSON.stringify(gio_hang));
}

// Hàm này cập nhật số lượng hiển thị trên badge của giỏ hàng ở giao diện
function cap_nhat_so_luong_gio() {
    const gio_hang = lay_gio_hang();
    const tong = gio_hang.reduce((sum, item) => sum + item.so_luong, 0);
    $('.cart-badge').text(tong);
    if (tong > 0) {
        $('.cart-badge').show();
    } else {
        $('.cart-badge').hide();
    }
    // Cập nhật mobile cart dot
    if (tong > 0) {
        $('.mobile-cart-dot').show();
    } else {
        $('.mobile-cart-dot').hide();
    }
}

// Hàm này thêm một sản phẩm vào giỏ hàng, nếu đã có thì tăng số lượng lên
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

// Hàm này xóa một sản phẩm khỏi giỏ hàng dựa vào ID sản phẩm
function xoa_khoi_gio(id) {
    let gio_hang = lay_gio_hang();
    gio_hang = gio_hang.filter(item => item.id !== id);
    luu_gio_hang(gio_hang);
    cap_nhat_so_luong_gio();
}

// Hàm này cập nhật số lượng của một sản phẩm trong giỏ hàng, nếu số lượng <= 0 thì xóa sản phẩm đó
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

// Hàm này tính tổng tiền của tất cả sản phẩm trong giỏ hàng
function tinh_tong_gio_hang() {
    const gio_hang = lay_gio_hang();
    return gio_hang.reduce((sum, item) => sum + (item.gia * item.so_luong), 0);
}

// Hàm này lấy danh sách yêu thích từ LocalStorage, nếu không có thì trả về mảng rỗng
function lay_yeu_thich() {
    return JSON.parse(localStorage.getItem('nhasachmay_wishlist') || '[]');
}

// Hàm này lưu danh sách yêu thích xuống LocalStorage dưới dạng JSON
function luu_yeu_thich(ds) {
    localStorage.setItem('nhasachmay_wishlist', JSON.stringify(ds));
}

// Hàm này kiểm tra xem một sản phẩm đã có trong danh sách yêu thích hay chưa
function da_yeu_thich(id) {
    const ds = lay_yeu_thich();
    return ds.includes(id);
}

// Hàm này thêm một sản phẩm vào danh sách yêu thích và cập nhật giao diện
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

// Hàm này xóa một sản phẩm khỏi danh sách yêu thích và cập nhật giao diện
function bo_yeu_thich(id) {
    let ds = lay_yeu_thich();
    ds = ds.filter(i => i !== id);
    luu_yeu_thich(ds);
    cap_nhat_so_luong_yeu_thich();
    hien_thi_toast('info', 'Đã bỏ', 'Sản phẩm đã xóa khỏi yêu thích.');
}

// Hàm này cập nhật số lượng hiển thị trên badge của danh sách yêu thích
function cap_nhat_so_luong_yeu_thich() {
    const ds = lay_yeu_thich();
    $('.wishlist-badge').text(ds.length);
    if (ds.length > 0) {
        $('.wishlist-badge').show();
    } else {
        $('.wishlist-badge').hide();
    }
}

// Hàm này kiểm tra độ mạnh của mật khẩu dựa trên các tiêu chí: độ dài, chữ hoa, chữ thường, số, ký tự đặc biệt
function kiem_tra_do_manh_mat_khau(mat_khau) {
    var diem = 0;
    var nhan = '';
    var mau = '';
    if (!mat_khau) {
        return { diem: 0, nhan: '', mau: 'transparent' };
    }
    diem += Math.min(30, mat_khau.length * 5);
    if (/[A-Z]/.test(mat_khau)) diem += 10;
    if (/[a-z]/.test(mat_khau)) diem += 10;
    if (/[0-9]/.test(mat_khau)) diem += 10;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(mat_khau)) diem += 15;
    if (mat_khau.length >= 12) diem += 10;
    if (/[A-Z]/.test(mat_khau) && /[a-z]/.test(mat_khau) && /[0-9]/.test(mat_khau) && /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(mat_khau)) {
        diem += 15;
    }
    diem = Math.min(100, diem);
    if (diem < 30) {
        nhan = 'Yếu';
        mau = '#e63946'; // Màu đỏ cho mật khẩu yếu
    } else if (diem < 60) {
        nhan = 'Trung bình';
        mau = '#ffb703'; // Màu vàng cho mật khẩu trung bình
    } else if (diem < 80) {
        nhan = 'Mạnh';
        mau = '#2a9d8f'; // Màu xanh lá cho mật khẩu mạnh
    } else {
        nhan = 'Rất mạnh';
        mau = '#1b7a6e'; // Màu xanh đậm cho mật khẩu rất mạnh
    }
    return { diem: diem, nhan: nhan, mau: mau };
}

// Hàm này gán sự kiện kiểm tra độ mạnh mật khẩu khi người dùng nhập vào ô input
function gan_kiem_tra_mat_khau(bo_chon_input) {
    $(bo_chon_input).on('input', function() {
        var mk = $(this).val();
        var $wrapper = $(this).closest('.password-wrapper');
        var $container = $wrapper.next('.pw-strength-container');
        if ($container.length === 0) {
            $wrapper.after(
                '<div class="pw-strength-container" style="margin-top:8px;">' +
                    '<div class="pw-strength-bar-bg">' +
                        '<div class="pw-strength-bar" style="width:0%;background:transparent;"></div>' +
                    '</div>' +
                    '<span class="pw-strength-label" style="font-size:0.75rem;font-weight:600;"></span>' +
                '</div>'
            );
            $container = $wrapper.next('.pw-strength-container');
        }
        var ket_qua = kiem_tra_do_manh_mat_khau(mk);
        var $bar = $container.find('.pw-strength-bar');
        var $label = $container.find('.pw-strength-label');
        if (mk.length === 0) {
            $bar.css({ width: '0%', background: 'transparent' });
            $label.text('');
        } else {
            $bar.css({ width: ket_qua.diem + '%', background: ket_qua.mau });
            $label.text('Độ mạnh: ' + ket_qua.nhan).css('color', ket_qua.mau);
        }
    });
}

// Hàm này gán sự kiện kiểm tra định dạng email khi người dùng nhập vào ô input
function gan_kiem_tra_email(bo_chon_input) {
    $(bo_chon_input).on('input', function() {
        var $input = $(this);
        var gia_tri = $input.val().trim();
        $input.removeClass('is-invalid');
        $input.siblings('.invalid-feedback').remove();
        if (gia_tri.length > 0) {
            var regex_email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!regex_email.test(gia_tri)) {
                $input.addClass('is-invalid');
                $input.after('<div class="invalid-feedback invalid-feedback-email">Email không hợp lệ (VD: email@example.com)</div>');
            }
        }
    });
}

// Hàm này gán sự kiện kiểm tra số điện thoại realtime: chỉ cho nhập số và đúng 10 số
function gan_kiem_tra_sdt(bo_chon_input) {
    $(bo_chon_input).on('input', function() {
        var $input = $(this);
        var gia_tri = $input.val().trim();
        // Chỉ cho phép nhập số
        gia_tri = gia_tri.replace(/[^0-9]/g, '');
        $input.val(gia_tri);
        $input.removeClass('is-invalid');
        $input.siblings('.invalid-feedback').remove();
        if (gia_tri.length > 0 && gia_tri.length !== 10) {
            $input.addClass('is-invalid');
            $input.after('<div class="invalid-feedback invalid-feedback-phone">Số điện thoại phải đúng 10 số</div>');
        }
    });
}

// Hàm này gán sự kiện kiểm tra tên người dùng, không cho phép chứa ký tự đặc biệt hoặc số
function gan_kiem_tra_ten(bo_chon_input) {
    $(bo_chon_input).on('input', function() {
        var $input = $(this);
        var gia_tri = $input.val().trim();
        $input.removeClass('is-invalid');
        $input.siblings('.invalid-feedback').remove();
        if (gia_tri.length > 0) {
            var regex_ten = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂẾưăạảấầẩẫậắằẳẵặẹẻẽềềểếỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s'-]+$/;
            if (!regex_ten.test(gia_tri)) {
                $input.addClass('is-invalid');
                if ($input.siblings('.invalid-feedback-name').length === 0) {
                    $input.after('<div class="invalid-feedback invalid-feedback-name">Tên không được chứa ký tự đặc biệt hoặc số</div>');
                }
            }
        }
    });
}

// Hàm này gán sự kiện kiểm tra xác nhận mật khẩu, so sánh hai ô mật khẩu có khớp nhau không
function gan_kiem_tra_xac_nhan_mat_khau() {
    $('form').each(function() {
        var $form = $(this);
        var $passwordInputs = $form.find('input[type="password"]');
        if ($passwordInputs.length >= 2) {
            var $pwInput = $($passwordInputs[0]);
            var $confirmInput = $($passwordInputs[1]);
            $pwInput.add($confirmInput).on('input', function() {
                var pw = $pwInput.val();
                var cf = $confirmInput.val();
                $confirmInput.removeClass('is-invalid');
                $confirmInput.siblings('.invalid-feedback-confirm').remove();
                if (cf.length > 0 && pw !== cf) {
                    $confirmInput.addClass('is-invalid');
                    $confirmInput.after('<div class="invalid-feedback invalid-feedback-confirm">Mật khẩu xác nhận không khớp</div>');
                }
            });
        }
    });
}

// Hàm này hiển thị thông báo dạng toast (popup nhỏ) với các loại: success, error, warning, info
function hien_thi_toast(loai, tieu_de, noi_dung) {
    const icons = {
        success: 'bi-check-circle-fill',
        error: 'bi-x-circle-fill',
        warning: 'bi-exclamation-triangle-fill',
        info: 'bi-info-circle-fill'
    };
    const $toast = $(`
        <div class="ns-toast ${loai}">
            <div class="ns-toast-icon"><i class="bi ${icons[loai]}"></i></div>
            <div class="ns-toast-content">
                <h6>${tieu_de}</h6>
                <p>${noi_dung}</p>
            </div>
            <button class="ns-toast-close">&times;</button>
        </div>
    `);
    let $container = $('.ns-toast-container');
    if (!$container.length) {
        $container = $('<div class="ns-toast-container"></div>').appendTo('body');
    }
    $container.append($toast);
    setTimeout(() => {
        $toast.css('animation', 'slideOutRight 0.3s ease forwards');
        setTimeout(() => $toast.remove(), 300);
    }, 3500);
    $toast.find('.ns-toast-close').click(function() {
        $toast.css('animation', 'slideOutRight 0.3s ease forwards');
        setTimeout(() => $toast.remove(), 300);
    });
}

// Hàm này kiểm tra tính hợp lệ của toàn bộ form: các trường required, email, số điện thoại, mật khẩu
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
            var regex_email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!regex_email.test(gia_tri)) {
                $input.addClass('is-invalid');
                $input.after(`<div class="invalid-feedback">Email không hợp lệ (VD: email@example.com)</div>`);
                hop_le = false;
            }
        }
        if ($input.attr('type') === 'tel' && gia_tri) {
            if (!/^[0-9]{10}$/.test(gia_tri.replace(/\s/g, ''))) {
                $input.addClass('is-invalid');
                $input.after(`<div class="invalid-feedback">Số điện thoại phải đúng 10 số</div>`);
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
        if ($input.attr('type') === 'text' && gia_tri && ($input.closest('#contactForm').length > 0 || $input.closest('#checkoutForm').length > 0)) {
            var regex_ten = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂẾưăạảấầẩẫậắằẳẵặẹẻẽềềểếỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s'-]+$/;
            if (!regex_ten.test(gia_tri)) {
                $input.addClass('is-invalid');
                if ($input.siblings('.invalid-feedback-name').length === 0) {
                    $input.after('<div class="invalid-feedback invalid-feedback-name">Tên không được chứa ký tự đặc biệt hoặc số</div>');
                }
                hop_le = false;
            }
        }
        if ($input.attr('type') === 'text' && gia_tri && $input.closest('#registerForm').length > 0) {
            var regex_ten = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂẾưăạảấầẩẫậắằẳẵặẹẻẽềềểếỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s'-]+$/;
            var $lastNameInput = $('#registerForm input[type="text"]').last();
            if ($input.is($lastNameInput) && !regex_ten.test(gia_tri)) {
                $input.addClass('is-invalid');
                if ($input.siblings('.invalid-feedback-name').length === 0) {
                    $input.after('<div class="invalid-feedback invalid-feedback-name">Tên không được chứa ký tự đặc biệt hoặc số</div>');
                }
                hop_le = false;
            }
        }
    });
    return hop_le;
}

// Hàm này hiển thị danh sách sách dạng lưới (grid) dựa trên mảng dữ liệu đầu vào và bộ chọn HTML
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
                    <div class="product-info" onclick="window.location.href='${DUONG_DAN_GOC === '' ? 'pages/' : ''}chitietsach.html?id=${s.id}'">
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
                        <button class="btn btn-view-detail" onclick="event.stopPropagation(); window.location.href='${DUONG_DAN_GOC === '' ? 'pages/' : ''}chitietsach.html?id=${s.id}'">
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

// Hàm này hiển thị danh sách sách dạng track (thanh trượt ngang)
function hien_thi_danh_sach_sach_track(sach, bo_chon) {
    let html = '';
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
                    <div class="track-card-info" onclick="window.location.href='${DUONG_DAN_GOC === '' ? 'pages/' : ''}chitietsach.html?id=${s.id}'">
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
                        <button class="btn btn-view-detail" onclick="event.stopPropagation(); window.location.href='${DUONG_DAN_GOC === '' ? 'pages/' : ''}chitietsach.html?id=${s.id}'">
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

// Hàm này lọc danh sách sách dựa trên từ khóa tìm kiếm (so khớp với tiêu đề, tác giả, thể loại)
function tim_kiem(tu_khoa) {
    tu_khoa = tu_khoa.toLowerCase().trim();
    if (!tu_khoa) return DU_LIEU_SACH;
    return DU_LIEU_SACH.filter(s => 
        s.tieu_de.toLowerCase().includes(tu_khoa) ||
        s.tac_gia.toLowerCase().includes(tu_khoa) ||
        s.the_loai.toLowerCase().includes(tu_khoa)
    );
}

// Hàm này chạy khi trang web đã sẵn sàng, khởi tạo tất cả các chức năng chính
$(document).ready(function() {
    // Đánh dấu trang đã khởi tạo xong để tránh xung đột CSS
    document.body.classList.add('initialized');
    // Cập nhật số lượng trên badge giỏ hàng và yêu thích
    cap_nhat_so_luong_gio();
    cap_nhat_so_luong_yeu_thich();
    // Tự động giới hạn ký tự nhập liệu trên các ô input
    tu_dong_gioi_han_50_ky_tu();
    // Gán sự kiện kiểm tra mật khẩu, email, tên và xác nhận mật khẩu
    gan_kiem_tra_mat_khau('#registerForm input[type="password"]');
    gan_kiem_tra_email('input[type="email"]');
    gan_kiem_tra_sdt('input[type="tel"]');
    gan_kiem_tra_xac_nhan_mat_khau();
    $('#registerForm input[type="text"]').last().each(function() {
        gan_kiem_tra_ten(this);
    });
    $('#contactForm input[type="text"]').each(function() {
        gan_kiem_tra_ten(this);
    });
    $('#checkoutForm input[type="text"]').each(function() {
        gan_kiem_tra_ten(this);
    });
    // Ẩn loader khi trang đã load xong sau 300ms
    setTimeout(() => {
        $('.page-loader').addClass('hidden');
        setTimeout(() => $('.page-loader').remove(), 400);
    }, 300);
    // Tạo nút cuộn lên đầu trang và xử lý sự kiện hiển thị nút khi cuộn xuống quá 300px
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
    // Xử lý đóng/mở menu di động khi nhấn nút toggle
    $(document).on('click', '.mobile-toggle', function() {
        $('.mobile-menu').addClass('open');
        $('.mobile-menu-overlay').addClass('open');
    });
    $(document).on('click', '.mobile-menu-close, .mobile-menu-overlay', function() {
        $('.mobile-menu').removeClass('open');
        $('.mobile-menu-overlay').removeClass('open');
    });
    // Xử lý nút hiện/ẩn mật khẩu trong ô input
    $(document).on('click', '.password-toggle', function() {
        const $input = $(this).siblings('input');
        const type = $input.attr('type');
        $input.attr('type', type === 'password' ? 'text' : 'password');
        $(this).toggleClass('bi-eye bi-eye-slash');
    });
    // Xử lý sự kiện thêm/bỏ yêu thích khi nhấn nút trái tim
    $(document).on('click', '.wishlist-btn', function(e) {
        e.stopPropagation();
        // Kiểm tra đăng nhập trước khi cho thêm yêu thích
        if (!localStorage.getItem('nhasachmay_user')) {
            const inPages = window.location.pathname.includes('/pages/');
            window.location.href = inPages ? 'dangnhap.html' : 'pages/dangnhap.html';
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
    // Xử lý tìm kiếm gợi ý khi gõ vào ô tìm kiếm (debounce 300ms trước khi hiển thị kết quả)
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
                        <div class="suggestion-item" onclick="window.location.href='${DUONG_DAN_GOC === '' ? 'pages/' : ''}chitietsach.html?id=${s.id}'">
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
    // Ẩn gợi ý tìm kiếm khi click ra ngoài vùng tìm kiếm
    $(document).click(function(e) {
        if (!$(e.target).closest('.search-container').length) {
            $('.search-suggestions').removeClass('active');
        }
    });
    // Kiểm tra form trước khi submit, nếu không hợp lệ thì chặn và focus vào ô lỗi đầu tiên
    $(document).on('submit', '.needs-validation', function(e) {
        if (!kiem_tra_form(this)) {
            e.preventDefault();
            $(this).find('.is-invalid').first().focus();
            return false;
        }
    });
    // Xử lý submit form tìm kiếm, chuyển hướng đến trang sách với từ khóa trên URL
    $(document).on('submit', '.search-form', function(e) {
        e.preventDefault();
        const tu_khoa = $(this).find('.search-input').val().trim();
        if (tu_khoa) {
            const duongDanGoc = DUONG_DAN_GOC === '' ? 'pages/' : DUONG_DAN_GOC;
            window.location.href = duongDanGoc + 'sach.html?tuKhoa=' + encodeURIComponent(tu_khoa);
        }
    });
    // Hàm này cập nhật logo khi chuyển đổi chế độ sáng/tối
    function cap_nhat_logo_dark() {
        const isDark = $('body').hasClass('dark-mode');
        $('.logo-link img, .footer-brand img, .mobile-menu-logo').each(function() {
            let src = $(this).attr('src');
            if (!src) return;
            if (isDark && !src.includes('logo(dark)')) {
                $(this).attr('src', src.replace('logo.png', 'logo(dark).png'));
            } else if (!isDark && src.includes('logo(dark)')) {
                $(this).attr('src', src.replace('logo(dark).png', 'logo.png'));
            }
        });
    }
    // Khôi phục chế độ tối từ LocalStorage khi tải trang
    if (localStorage.getItem('nhasachmay_darkmode') === 'true') {
        $('body').addClass('dark-mode');
        $('#btnDarkMode i').attr('class', 'bi bi-sun');
        $('#mobileDarkModeToggle i').attr('class', 'bi bi-sun');
        $('#mobileDarkModeToggle .mobile-dark-label').text('Sáng');
    }
    cap_nhat_logo_dark();
    // Xử lý sự kiện bật/tắt chế độ tối và lưu trạng thái
    $(document).on('click', '#btnDarkMode', function() {
        $('body').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        localStorage.setItem('nhasachmay_darkmode', isDark);
        $(this).find('i').attr('class', isDark ? 'bi bi-sun' : 'bi bi-moon-stars');
        cap_nhat_logo_dark();
    });
    // Xử lý nút chuyển đổi tối/sáng trong menu di động
    $(document).on('click', '#mobileDarkModeToggle', function(e) {
        e.preventDefault();
        $('body').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        localStorage.setItem('nhasachmay_darkmode', isDark);
        $('#btnDarkMode i').attr('class', isDark ? 'bi bi-sun' : 'bi bi-moon-stars');
        const $toggle = $(this);
        $toggle.find('i').attr('class', isDark ? 'bi bi-sun' : 'bi bi-moon-stars');
        $toggle.find('.mobile-dark-label').text(isDark ? 'Sáng' : 'Tối');
        cap_nhat_logo_dark();
    });
    // Lắng nghe sự kiện thay đổi LocalStorage từ các tab khác để đồng bộ chế độ tối
    $(window).on('storage', function(e) {
        if (e.originalEvent.key === 'nhasachmay_darkmode') {
            const isDark = e.originalEvent.newValue === 'true';
            $('body').toggleClass('dark-mode', isDark);
            $('#btnDarkMode i').attr('class', isDark ? 'bi bi-sun' : 'bi bi-moon-stars');
            cap_nhat_logo_dark();
        }
    });
});