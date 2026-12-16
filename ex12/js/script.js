const formLich = document.getElementById("form-lich");
const ngayNhap = document.getElementById("ngay-nhap");
const thangNhap = document.getElementById("thang-nhap");
const namNhap = document.getElementById("nam-nhap");
const formError = document.getElementById("form-error");
const themeToggle = document.getElementById("theme-toggle");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

function vietHoaChuoi(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function soNgayTrongThang(thang, nam) {
    const date = new Date(0);
    date.setFullYear(nam, thang, 0);
    return date.getDate();
}

function taoNgayChuan(ngay, thang, nam) {
    const date = new Date(0);
    date.setFullYear(nam, thang - 1, ngay);
    date.setHours(0, 0, 0, 0);
    return date;
}

function hienThiLoiChao() {
    const gio = new Date().getHours();
    let loiChao;

    if (gio < 12) {
        loiChao = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao = "Chào buổi chiều!";
    } else {
        loiChao = "Chào buổi tối!";
    }

    document.getElementById("loi-chao").textContent = loiChao;
}

function xoaTrangThaiLoi() {
    formError.textContent = "";
    [ngayNhap, thangNhap, namNhap].forEach(function (input) {
        input.classList.remove("input-error");
        input.removeAttribute("aria-invalid");
    });
}

function baoLoi(input, message) {
    formError.textContent = message;
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
    input.focus();
}

function capNhatLich(ngay, thang, nam) {
    const hopLe = Number.isInteger(ngay)
        && Number.isInteger(thang)
        && Number.isInteger(nam)
        && nam >= 1
        && nam <= 9999
        && thang >= 1
        && thang <= 12
        && ngay >= 1
        && ngay <= soNgayTrongThang(thang, nam);

    if (!hopLe) {
        return false;
    }

    const date = taoNgayChuan(ngay, thang, nam);

    document.getElementById("nam").textContent = String(nam);
    document.getElementById("thang").textContent = `Tháng ${thang}`;
    document.getElementById("ngay").textContent = String(ngay);
    document.getElementById("thu").textContent =
        vietHoaChuoi(dinhDangThu.format(date));

    return true;
}

function capNhatNhanTheme() {
    const dangToi = document.documentElement.getAttribute("data-theme") === "dark"
        || (!document.documentElement.hasAttribute("data-theme")
            && window.matchMedia("(prefers-color-scheme: dark)").matches);
    themeToggle.textContent = dangToi ? "Chế độ sáng" : "Chế độ tối";
}

themeToggle.addEventListener("click", function () {
    const dangToi = document.documentElement.getAttribute("data-theme") === "dark"
        || (!document.documentElement.hasAttribute("data-theme")
            && window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.setAttribute("data-theme", dangToi ? "light" : "dark");
    capNhatNhanTheme();
});

[ngayNhap, thangNhap, namNhap].forEach(function (input) {
    input.addEventListener("input", xoaTrangThaiLoi);
});

const homNay = new Date();
ngayNhap.value = homNay.getDate();
thangNhap.value = homNay.getMonth() + 1;
namNhap.value = homNay.getFullYear();

hienThiLoiChao();
capNhatNhanTheme();
capNhatLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());

formLich.addEventListener("submit", function (event) {
    event.preventDefault();
    xoaTrangThaiLoi();

    const ngay = Number(ngayNhap.value.trim());
    const thang = Number(thangNhap.value.trim());
    const nam = Number(namNhap.value.trim());

    if (!namNhap.value.trim() || !Number.isInteger(nam) || nam < 1 || nam > 9999) {
        baoLoi(namNhap, "Năm không hợp lệ (phải là số nguyên từ 1 đến 9999).");
        return;
    }

    if (!thangNhap.value.trim() || !Number.isInteger(thang) || thang < 1 || thang > 12) {
        baoLoi(thangNhap, "Tháng phải nằm trong khoảng từ 1 đến 12.");
        return;
    }

    const maxNgay = soNgayTrongThang(thang, nam);
    if (!ngayNhap.value.trim() || !Number.isInteger(ngay) || ngay < 1 || ngay > maxNgay) {
        baoLoi(
            ngayNhap,
            `Ngày không hợp lệ: tháng ${thang} năm ${nam} chỉ có từ 1 đến ${maxNgay} ngày.`
        );
        return;
    }

    capNhatLich(ngay, thang, nam);
});
