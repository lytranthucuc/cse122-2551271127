(function () {
    const anhMau = document.getElementById("anh-mau");
    const thanhNut = document.getElementById("thanh-nut");
    const danhSachNut = thanhNut.querySelectorAll(".nut");

    thanhNut.addEventListener("click", function (event) {
        const nutDuocChon = event.target.closest(".nut");
        if (!nutDuocChon) return;

        const tenHieuUng = nutDuocChon.dataset.hieuUng;

        danhSachNut.forEach(function (nut) {
            nut.classList.remove("active");
        });
        nutDuocChon.classList.add("active");

        anhMau.className = "hieu-ung-" + tenHieuUng;
    });
})();
