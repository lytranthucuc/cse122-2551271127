(function () {
    const formLich = document.getElementById("form-lich");
    const inputNgay = document.getElementById("input-ngay");
    const inputThang = document.getElementById("input-thang");
    const inputNam = document.getElementById("input-nam");

    const elNam = document.getElementById("nam");
    const elThang = document.getElementById("thang");
    const elNgay = document.getElementById("ngay");
    const elThu = document.getElementById("thu");
    const elLoiChao = document.getElementById("loi-chao");
    const elThongBaoLoi = document.getElementById("thong-bao-loi");

    const boDinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    function vietHoaChuDauMoiTu(chuoi) {
        return chuoi
            .split(" ")
            .map(function (tu) {
                return tu.charAt(0).toUpperCase() + tu.slice(1);
            })
            .join(" ");
    }

    function capNhatLoiChao() {
        const gio = new Date().getHours();
        if (gio < 12) {
            elLoiChao.textContent = "Chào buổi sáng!";
        } else if (gio < 18) {
            elLoiChao.textContent = "Chào buổi chiều!";
        } else {
            elLoiChao.textContent = "Chào buổi tối!";
        }
    }

    function docSoNguyen(inputEl) {
        const raw = inputEl.value.trim();
        if (raw === "") return NaN;
        const giaTri = Number(raw);
        return Number.isInteger(giaTri) ? giaTri : NaN;
    }

    function hienThiLich(ngay, thang, nam) {
        const ngayHopLe =
            Number.isInteger(ngay) &&
            Number.isInteger(thang) &&
            Number.isInteger(nam) &&
            nam >= 1 &&
            nam <= 9999 &&
            thang >= 1 &&
            thang <= 12 &&
            ngay >= 1 &&
            ngay <= 31;

        if (!ngayHopLe) {
            elThongBaoLoi.textContent = "Vui lòng nhập số nguyên Ngày (1–31), Tháng (1–12), Năm (1–9999).";
            return;
        }

        const doiTuongNgay = new Date(nam, thang - 1, ngay);
        if (nam < 100) {
            doiTuongNgay.setFullYear(nam, thang - 1, ngay);
        }
        doiTuongNgay.setHours(12, 0, 0, 0);

        if (
            doiTuongNgay.getFullYear() !== nam ||
            doiTuongNgay.getMonth() !== thang - 1 ||
            doiTuongNgay.getDate() !== ngay
        ) {
            elThongBaoLoi.textContent = "Ngày " + ngay + "/" + thang + "/" + nam + " không tồn tại trong lịch.";
            return;
        }

        elThongBaoLoi.textContent = "";
        elNam.textContent = nam;
        elThang.textContent = "Tháng " + thang;
        elNgay.textContent = ngay;
        elThu.textContent = vietHoaChuDauMoiTu(boDinhDangThu.format(doiTuongNgay));
    }

    formLich.addEventListener("submit", function (event) {
        event.preventDefault();
        hienThiLich(docSoNguyen(inputNgay), docSoNguyen(inputThang), docSoNguyen(inputNam));
    });

    capNhatLoiChao();
    hienThiLich(docSoNguyen(inputNgay), docSoNguyen(inputThang), docSoNguyen(inputNam));
})();
