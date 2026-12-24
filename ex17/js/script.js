(function () {
    const formDk = document.getElementById("form-dk");
    const inputHoTen = document.getElementById("ho-ten");
    const inputEmail = document.getElementById("email");
    const inputMatKhau = document.getElementById("mat-khau");
    const inputXacNhan = document.getElementById("xac-nhan");

    const tbHoTen = document.getElementById("tb-ho-ten");
    const tbEmail = document.getElementById("tb-email");
    const tbMatKhau = document.getElementById("tb-mat-khau");
    const tbXacNhan = document.getElementById("tb-xac-nhan");
    const tbTong = document.getElementById("tb-tong");

    const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function datTrangThai(input, tbEl, hopLe, thongBao) {
        input.classList.remove("ok", "loi");
        tbEl.classList.remove("ok", "loi");

        if (hopLe) {
            input.classList.add("ok");
            tbEl.classList.add("ok");
            tbEl.textContent = "✓ Hợp lệ";
            return true;
        }
        input.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = "✗ " + thongBao;
        return false;
    }

    function kiemTraHoTen() {
        const giaTri = inputHoTen.value.trim();
        if (!giaTri) {
            return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên không được để trống");
        }
        if (giaTri.length < 2) {
            return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
        }
        return datTrangThai(inputHoTen, tbHoTen, true);
    }

    function kiemTraEmail() {
        const giaTri = inputEmail.value.trim();
        if (!giaTri) {
            return datTrangThai(inputEmail, tbEmail, false, "Email không được để trống");
        }
        if (!giaTri.includes("@")) {
            return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
        }
        const phan = giaTri.split("@");
        if (phan.length !== 2 || !phan[1]) {
            return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
        }
        if (!REGEX_EMAIL.test(giaTri)) {
            return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (sai định dạng tên miền)");
        }
        return datTrangThai(inputEmail, tbEmail, true);
    }

    function kiemTraMatKhau() {
        const giaTri = inputMatKhau.value;
        if (!giaTri) {
            return datTrangThai(inputMatKhau, tbMatKhau, false, "Mật khẩu không được để trống");
        }
        if (giaTri.length < 6) {
            return datTrangThai(inputMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
        }
        return datTrangThai(inputMatKhau, tbMatKhau, true);
    }

    function kiemTraXacNhan() {
        const giaTri = inputXacNhan.value;
        if (!giaTri) {
            return datTrangThai(inputXacNhan, tbXacNhan, false, "Xác nhận mật khẩu không được để trống");
        }
        if (giaTri !== inputMatKhau.value) {
            return datTrangThai(inputXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
        }
        return datTrangThai(inputXacNhan, tbXacNhan, true);
    }

    function xoaThongBaoTong() {
        tbTong.textContent = "";
        tbTong.classList.remove("thanh-cong");
    }

    inputHoTen.addEventListener("input", function () {
        xoaThongBaoTong();
        kiemTraHoTen();
    });

    inputEmail.addEventListener("input", function () {
        xoaThongBaoTong();
        kiemTraEmail();
    });

    inputMatKhau.addEventListener("input", function () {
        xoaThongBaoTong();
        kiemTraMatKhau();
        if (inputXacNhan.value !== "" || inputXacNhan.classList.contains("loi") || inputXacNhan.classList.contains("ok")) {
            kiemTraXacNhan();
        }
    });

    inputXacNhan.addEventListener("input", function () {
        xoaThongBaoTong();
        kiemTraXacNhan();
    });

    formDk.addEventListener("submit", function (event) {
        event.preventDefault();
        const okHoTen = kiemTraHoTen();
        const okEmail = kiemTraEmail();
        const okMatKhau = kiemTraMatKhau();
        const okXacNhan = kiemTraXacNhan();

        if (okHoTen && okEmail && okMatKhau && okXacNhan) {
            tbTong.classList.add("thanh-cong");
            tbTong.textContent = "✓ Đăng ký tài khoản thành công!";
        } else {
            xoaThongBaoTong();
            if (!okHoTen) inputHoTen.focus();
            else if (!okEmail) inputEmail.focus();
            else if (!okMatKhau) inputMatKhau.focus();
            else if (!okXacNhan) inputXacNhan.focus();
        }
    });
})();
