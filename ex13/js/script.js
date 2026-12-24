(function () {
    const gioChuc = document.getElementById("gio-chuc");
    const gioDonVi = document.getElementById("gio-don-vi");
    const phutChuc = document.getElementById("phut-chuc");
    const phutDonVi = document.getElementById("phut-don-vi");
    const giayChuc = document.getElementById("giay-chuc");
    const giayDonVi = document.getElementById("giay-don-vi");
    const haiCham1 = document.getElementById("hai-cham-1");
    const haiCham2 = document.getElementById("hai-cham-2");
    const elLoiChao = document.getElementById("loi-chao");

    let hienHaiCham = true;

    function duongDanAnhSo(chuSo) {
        return "images/" + String(chuSo).padStart(2, "0") + ".gif";
    }

    function ganChuSo(phanTuAnh, chuSo) {
        phanTuAnh.src = duongDanAnhSo(chuSo);
        phanTuAnh.alt = String(chuSo);
    }

    function capNhatLoiChao(gio) {
        if (gio < 12) {
            elLoiChao.textContent = "Chào buổi sáng";
        } else if (gio < 18) {
            elLoiChao.textContent = "Chào buổi chiều";
        } else {
            elLoiChao.textContent = "Chào buổi tối";
        }
    }

    function capNhat() {
        const bayGio = new Date();
        const gio = bayGio.getHours();
        const phut = bayGio.getMinutes();
        const giay = bayGio.getSeconds();

        ganChuSo(gioChuc, Math.floor(gio / 10));
        ganChuSo(gioDonVi, gio % 10);

        ganChuSo(phutChuc, Math.floor(phut / 10));
        ganChuSo(phutDonVi, phut % 10);

        ganChuSo(giayChuc, Math.floor(giay / 10));
        ganChuSo(giayDonVi, giay % 10);

        haiCham1.classList.toggle("an", !hienHaiCham);
        haiCham2.classList.toggle("an", !hienHaiCham);
        hienHaiCham = !hienHaiCham;

        capNhatLoiChao(gio);
    }

    capNhat();
    setInterval(capNhat, 1000);
})();
