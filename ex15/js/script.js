(function () {
    const elPhepTinh = document.getElementById("phep-tinh");
    const elKetQua = document.getElementById("ket-qua");
    const banPhim = document.getElementById("ban-phim");

    let bieuThuc = "";
    let vuaTinhXong = false;
    let ketQuaCuoi = "0";

    const TOAN_TU_HIEN_THI = ["+", "−", "×", "÷"];

    function laToanTu(kyTu) {
        return ["+", "-", "*", "/"].includes(kyTu);
    }

    function chuanHoaHienThi(chuoi) {
        return chuoi
            .replace(/[×*]/g, " × ")
            .replace(/[÷/]/g, " ÷ ")
            .replace(/\+/g, " + ")
            .replace(/[−-]/g, " − ")
            .replace(/\(\s+−\s+/g, "(−")
            .replace(/(×|÷|%)\s+−\s+/g, "$1 −")
            .replace(/^\s*−\s+/, "−")
            .replace(/\s+/g, " ")
            .trim();
    }

    function capNhatManHinh(hienThiKetQua) {
        elPhepTinh.textContent = chuanHoaHienThi(bieuThuc);
        if (hienThiKetQua !== undefined) {
            elKetQua.textContent = hienThiKetQua;
        }
    }

    function tachToken(expr) {
        const tokens = [];
        let i = 0;

        while (i < expr.length) {
            const ch = expr[i];
            if (ch === " ") {
                i++;
                continue;
            }

            if ((ch >= "0" && ch <= "9") || ch === ".") {
                let so = "";
                let demCham = 0;
                while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
                    if (expr[i] === ".") {
                        demCham++;
                        if (demCham > 1) {
                            throw new Error("Số thập phân không hợp lệ");
                        }
                    }
                    so += expr[i];
                    i++;
                }
                if (so === ".") {
                    throw new Error("Biểu thức không hợp lệ");
                }
                tokens.push({ loai: "SO", giaTri: parseFloat(so) });
                continue;
            }

            if (ch === "(" || ch === ")") {
                tokens.push({ loai: "NGOAC", giaTri: ch });
                i++;
                continue;
            }

            if (ch === "%") {

                let j = i + 1;
                while (j < expr.length && expr[j] === " ") j++;
                const sauLaToanHang =
                    j < expr.length &&
                    ((expr[j] >= "0" && expr[j] <= "9") || expr[j] === "." || expr[j] === "(");
                if (sauLaToanHang) {
                    tokens.push({ loai: "TOAN_TU", giaTri: "%" });
                } else {
                    tokens.push({ loai: "PHAN_TRAM", giaTri: "%" });
                }
                i++;
                continue;
            }

            if (laToanTu(ch)) {
                const tokenTruoc = tokens[tokens.length - 1];
                const laDauAmDon =
                    ch === "-" &&
                    (!tokenTruoc ||
                        tokenTruoc.loai === "TOAN_TU" ||
                        (tokenTruoc.loai === "NGOAC" && tokenTruoc.giaTri === "("));

                if (laDauAmDon) {
                    tokens.push({ loai: "TOAN_TU", giaTri: "u-" });
                } else {
                    tokens.push({ loai: "TOAN_TU", giaTri: ch });
                }
                i++;
                continue;
            }

            throw new Error("Ký tự không hợp lệ");
        }

        return tokens;
    }

    function doUuTien(op) {
        if (op === "+" || op === "-") return 1;
        if (op === "*" || op === "/" || op === "%") return 2;
        if (op === "u-") return 3;
        return 0;
    }

    function tinhBieuThucAnToan(exprRaw) {
        const expr = exprRaw
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        if (!expr.trim()) return 0;

        const tokens = tachToken(expr);
        const output = [];
        const stack = [];

        for (let i = 0; i < tokens.length; i++) {
            const tk = tokens[i];

            if (tk.loai === "SO") {
                output.push(tk);
            } else if (tk.loai === "PHAN_TRAM") {
                output.push(tk);
            } else if (tk.loai === "TOAN_TU") {
                const ketHopPhai = tk.giaTri === "u-";
                while (
                    stack.length > 0 &&
                    stack[stack.length - 1].loai === "TOAN_TU" &&
                    (ketHopPhai
                        ? doUuTien(stack[stack.length - 1].giaTri) > doUuTien(tk.giaTri)
                        : doUuTien(stack[stack.length - 1].giaTri) >= doUuTien(tk.giaTri))
                ) {
                    output.push(stack.pop());
                }
                stack.push(tk);
            } else if (tk.loai === "NGOAC" && tk.giaTri === "(") {
                stack.push(tk);
            } else if (tk.loai === "NGOAC" && tk.giaTri === ")") {
                while (stack.length > 0 && stack[stack.length - 1].giaTri !== "(") {
                    output.push(stack.pop());
                }
                if (stack.length === 0) {
                    throw new Error("Thiếu ngoặc mở");
                }
                stack.pop();
            }
        }

        while (stack.length > 0) {
            const top = stack.pop();
            if (top.loai === "NGOAC") {
                throw new Error("Thiếu ngoặc đóng");
            }
            output.push(top);
        }

        const evalStack = [];
        for (let i = 0; i < output.length; i++) {
            const tk = output[i];
            if (tk.loai === "SO") {
                evalStack.push(tk.giaTri);
            } else if (tk.loai === "PHAN_TRAM") {
                if (evalStack.length < 1) throw new Error("Biểu thức sai");
                evalStack.push(evalStack.pop() / 100);
            } else if (tk.loai === "TOAN_TU" && tk.giaTri === "u-") {
                if (evalStack.length < 1) throw new Error("Biểu thức sai");
                evalStack.push(-evalStack.pop());
            } else if (tk.loai === "TOAN_TU") {
                if (evalStack.length < 2) throw new Error("Biểu thức sai");
                const b = evalStack.pop();
                const a = evalStack.pop();
                if (tk.giaTri === "+") evalStack.push(a + b);
                else if (tk.giaTri === "-") evalStack.push(a - b);
                else if (tk.giaTri === "*") evalStack.push(a * b);
                else if (tk.giaTri === "/") {
                    if (b === 0) throw new Error("Lỗi: chia cho 0");
                    evalStack.push(a / b);
                } else if (tk.giaTri === "%") {
                    if (b === 0) throw new Error("Lỗi: chia cho 0");
                    evalStack.push(a % b);
                }
            }
        }

        if (evalStack.length !== 1 || !Number.isFinite(evalStack[0])) {
            throw new Error("Lỗi phép tính");
        }

        return Number(evalStack[0].toFixed(10));
    }

    function themGiaTri(giaTri) {
        if (vuaTinhXong) {
            if (TOAN_TU_HIEN_THI.includes(giaTri) || giaTri === "%") {
                bieuThuc = ketQuaCuoi === "Lỗi" ? "" : ketQuaCuoi;
            } else {
                bieuThuc = "";
            }
            vuaTinhXong = false;
        }

        const kyTuCuoi = bieuThuc.slice(-1);

        if (TOAN_TU_HIEN_THI.includes(giaTri)) {
            if (bieuThuc === "" && giaTri !== "−") return;
            if (giaTri === "−" && (kyTuCuoi === "×" || kyTuCuoi === "÷" || kyTuCuoi === "%" || kyTuCuoi === "(")) {
                bieuThuc += giaTri;
            } else if (TOAN_TU_HIEN_THI.includes(kyTuCuoi)) {
                if (kyTuCuoi === "−" && ["×", "÷", "%"].includes(bieuThuc.slice(-2, -1))) {
                    bieuThuc = bieuThuc.slice(0, -2) + giaTri;
                } else {
                    bieuThuc = bieuThuc.slice(0, -1) + giaTri;
                }
            } else {
                bieuThuc += giaTri;
            }
        } else if (giaTri === ".") {
            const phanCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
            if (phanCuoi && phanCuoi.includes(".")) return;
            if (!phanCuoi) bieuThuc += "0";
            bieuThuc += ".";
        } else {
            bieuThuc += giaTri;
        }

        capNhatManHinh();
    }

    function themNgoacThongMinh() {
        if (vuaTinhXong) {
            bieuThuc = "";
            vuaTinhXong = false;
        }
        const soMo = (bieuThuc.match(/\(/g) || []).length;
        const soDong = (bieuThuc.match(/\)/g) || []).length;
        const kyTuCuoi = bieuThuc.slice(-1);

        if (soMo > soDong && kyTuCuoi && !TOAN_TU_HIEN_THI.includes(kyTuCuoi) && kyTuCuoi !== "(") {
            bieuThuc += ")";
        } else {
            bieuThuc += "(";
        }
        capNhatManHinh();
    }

    function xoaTatCa() {
        bieuThuc = "";
        ketQuaCuoi = "0";
        vuaTinhXong = false;
        capNhatManHinh("0");
    }

    function xoaMotKyTu() {
        if (vuaTinhXong) {
            xoaTatCa();
            return;
        }
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
    }

    function thucHienTinh() {
        if (!bieuThuc.trim()) return;
        try {
            const ketQua = tinhBieuThucAnToan(bieuThuc);
            ketQuaCuoi = String(ketQua);
            capNhatManHinh(ketQuaCuoi);
            vuaTinhXong = true;
        } catch (err) {
            ketQuaCuoi = "Lỗi";
            capNhatManHinh(err.message || "Lỗi");
            vuaTinhXong = true;
        }
    }

    banPhim.addEventListener("click", function (event) {
        const nut = event.target.closest("button");
        if (!nut) return;

        const hanhDong = nut.dataset.hanhDong;
        const giaTri = nut.dataset.giaTri;

        if (hanhDong === "xoa") xoaTatCa();
        else if (hanhDong === "ngoac") themNgoacThongMinh();
        else if (hanhDong === "bang") thucHienTinh();
        else if (giaTri !== undefined) themGiaTri(giaTri);
    });

    document.addEventListener("keydown", function (event) {
        const key = event.key;
        if ((key >= "0" && key <= "9") || key === "." || key === "%" || key === "(" || key === ")") {
            if (vuaTinhXong && (key === "(" || key === ")")) {
                bieuThuc = "";
                vuaTinhXong = false;
            }
            themGiaTri(key);
        } else if (key === "+") {
            themGiaTri("+");
        } else if (key === "-") {
            themGiaTri("−");
        } else if (key === "*") {
            themGiaTri("×");
        } else if (key === "/") {
            event.preventDefault();
            themGiaTri("÷");
        } else if (key === "Enter" || key === "=") {
            event.preventDefault();
            thucHienTinh();
        } else if (key === "Backspace") {
            xoaMotKyTu();
        } else if (key === "Escape" || key.toLowerCase() === "c") {
            xoaTatCa();
        }
    });
})();
