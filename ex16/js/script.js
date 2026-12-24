(function () {
    const formViec = document.getElementById("form-viec");
    const inputViec = document.getElementById("nhap-viec");
    const ulDanhSach = document.getElementById("danh-sach");
    const elChanTrang = document.getElementById("chan-trang");

    let danhSachViec = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, ten: "Làm bài tập CSS Grid", done: false },
        { id: 3, ten: "Quay video OBS nộp bài", done: false }
    ];
    let idTiepTheo = 4;

    function capNhatBoDem() {
        const soChuaXong = danhSachViec.filter(function (viec) {
            return !viec.done;
        }).length;
        elChanTrang.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
    }

    function daoTrangThai(id) {
        danhSachViec = danhSachViec.map(function (viec) {
            if (viec.id === id) {
                return { id: viec.id, ten: viec.ten, done: !viec.done };
            }
            return viec;
        });
        veDanhSach();
    }

    function xoaViec(id) {
        danhSachViec = danhSachViec.filter(function (viec) {
            return viec.id !== id;
        });
        veDanhSach();
    }

    function veDanhSach() {
        ulDanhSach.innerHTML = "";

        if (danhSachViec.length === 0) {
            const mucTrong = document.createElement("li");
            mucTrong.className = "trong";
            mucTrong.style.cursor = "default";
            mucTrong.style.justifyContent = "center";
            mucTrong.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
            ulDanhSach.appendChild(mucTrong);
            capNhatBoDem();
            return;
        }

        danhSachViec.forEach(function (viec) {
            const li = document.createElement("li");
            if (viec.done) {
                li.className = "done";
            }

            const oKiem = document.createElement("span");
            oKiem.className = "o-kiem";
            oKiem.setAttribute("role", "checkbox");
            oKiem.setAttribute("tabindex", "0");
            oKiem.setAttribute("aria-checked", String(viec.done));
            oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);
            oKiem.textContent = viec.done ? "✓" : "";
            oKiem.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    event.stopPropagation();
                    daoTrangThai(viec.id);
                }
            });

            const tenViec = document.createElement("span");
            tenViec.className = "ten-viec";
            tenViec.textContent = viec.ten;

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "nut-xoa";
            nutXoa.textContent = "Xoá";
            nutXoa.addEventListener("click", function (event) {
                event.stopPropagation();
                xoaViec(viec.id);
            });

            li.addEventListener("click", function () {
                daoTrangThai(viec.id);
            });

            li.appendChild(oKiem);
            li.appendChild(tenViec);
            li.appendChild(nutXoa);
            ulDanhSach.appendChild(li);
        });

        capNhatBoDem();
    }

    formViec.addEventListener("submit", function (event) {
        event.preventDefault();
        const noiDung = inputViec.value.trim();
        if (!noiDung) {
            inputViec.focus();
            return;
        }

        danhSachViec.push({
            id: idTiepTheo++,
            ten: noiDung,
            done: false
        });
        inputViec.value = "";
        inputViec.focus();
        veDanhSach();
    });

    veDanhSach();
})();
