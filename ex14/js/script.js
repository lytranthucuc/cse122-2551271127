(function () {
    const danhSachKyQuan = [
        {
            so: 1,
            ten: "Vịnh Hạ Long",
            moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
            anh: "images/1-vinh-ha-long.jpg"
        },
        {
            so: 2,
            ten: "Hang Sơn Đoòng",
            moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
            anh: "images/2-son-doong.jpg"
        },
        {
            so: 3,
            ten: "Thác Bản Giốc",
            moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
            anh: "images/3-thac-ban-gioc.jpg"
        },
        {
            so: 4,
            ten: "Fansipan",
            moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
            anh: "images/4-fansipan.jpg"
        },
        {
            so: 5,
            ten: "Đồng bằng sông Cửu Long",
            moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
            anh: "images/5-mekong.jpg"
        },
        {
            so: 6,
            ten: "Động Phong Nha",
            moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
            anh: "images/6-phong-nha.jpg"
        }
    ];

    const khungLuoi = document.getElementById("danh-sach-ky-quan");

    function taoTheKyQuan(kyQuan) {
        const the = document.createElement("article");
        the.className = "the";

        const anh = document.createElement("img");
        anh.src = kyQuan.anh;
        anh.alt = kyQuan.ten;

        const noiDung = document.createElement("div");
        noiDung.className = "noi-dung-the";

        const tieuDe = document.createElement("h2");
        tieuDe.textContent = kyQuan.so + ". " + kyQuan.ten;

        const moTa = document.createElement("p");
        moTa.textContent = kyQuan.moTa;

        noiDung.appendChild(tieuDe);
        noiDung.appendChild(moTa);

        the.appendChild(anh);
        the.appendChild(noiDung);
        return the;
    }

    danhSachKyQuan.forEach(function (kyQuan) {
        khungLuoi.appendChild(taoTheKyQuan(kyQuan));
    });
})();
