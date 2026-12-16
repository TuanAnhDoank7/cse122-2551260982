const formLich = document.getElementById("form-lich");
const ngayNhap = document.getElementById("ngay-nhap");
const thangNhap = document.getElementById("thang-nhap");
const namNhap = document.getElementById("nam-nhap");
const formError = document.getElementById("form-error");
const loiChaoEl = document.getElementById("loi-chao");
const themeToggle = document.getElementById("theme-toggle");

const inputs = [ngayNhap, thangNhap, namNhap];

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

const vietHoaChuoi = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const soNgayTrongThang = (thang, nam) => {
    const date = new Date(0);
    date.setFullYear(nam, thang, 0);
    return date.getDate();
};

const taoNgayChuan = (ngay, thang, nam) => {
    const date = new Date(0);
    date.setFullYear(nam, thang - 1, ngay);
    date.setHours(0, 0, 0, 0);
    return date;
};

const hienThiLoiChao = () => {
    const gio = new Date().getHours();
    let loiChao = "Chào buổi tối!";

    if (gio < 12) {
        loiChao = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao = "Chào buổi chiều!";
    }

    if (loiChaoEl.textContent !== loiChao) {
        loiChaoEl.textContent = loiChao;
    }
};

const validateDate = (ngay, thang, nam) => {
    if (!Number.isInteger(nam) || nam < 1 || nam > 9999) {
        return {
            ok: false,
            field: namNhap,
            message: "Năm không hợp lệ (phải là số nguyên từ 1 đến 9999)."
        };
    }

    if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
        return {
            ok: false,
            field: thangNhap,
            message: "Tháng phải nằm trong khoảng từ 1 đến 12."
        };
    }

    const maxNgay = soNgayTrongThang(thang, nam);
    if (!Number.isInteger(ngay) || ngay < 1 || ngay > maxNgay) {
        return {
            ok: false,
            field: ngayNhap,
            message: `Ngày không hợp lệ: tháng ${thang} năm ${nam} chỉ có từ 1 đến ${maxNgay} ngày.`
        };
    }

    return { ok: true, field: null, message: "" };
};

const xoaTrangThaiLoi = () => {
    formError.textContent = "";
    inputs.forEach((input) => {
        input.classList.remove("input-error");
        input.removeAttribute("aria-invalid");
    });
};

const baoLoi = (input, message) => {
    formError.textContent = message;
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
    input.focus();
};

const capNhatLich = (ngay, thang, nam) => {
    const result = validateDate(ngay, thang, nam);
    if (!result.ok) {
        return result;
    }

    const date = taoNgayChuan(ngay, thang, nam);

    document.getElementById("nam").textContent = String(nam);
    document.getElementById("thang").textContent = `Tháng ${thang}`;
    document.getElementById("ngay").textContent = String(ngay);
    document.getElementById("thu").textContent =
        vietHoaChuoi(dinhDangThu.format(date));

    return result;
};

const isDarkMode = () =>
    document.documentElement.getAttribute("data-theme") === "dark"
    || (!document.documentElement.hasAttribute("data-theme")
        && window.matchMedia("(prefers-color-scheme: dark)").matches);

const capNhatNhanTheme = () => {
    themeToggle.textContent = isDarkMode() ? "Chế độ sáng" : "Chế độ tối";
};

themeToggle.addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", isDarkMode() ? "light" : "dark");
    capNhatNhanTheme();
});

inputs.forEach((input) => {
    input.addEventListener("input", xoaTrangThaiLoi);
});

const homNay = new Date();
ngayNhap.value = homNay.getDate();
thangNhap.value = homNay.getMonth() + 1;
namNhap.value = homNay.getFullYear();

hienThiLoiChao();
setInterval(hienThiLoiChao, 60000);
capNhatNhanTheme();
capNhatLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());

formLich.addEventListener("submit", (event) => {
    event.preventDefault();
    xoaTrangThaiLoi();

    const ngay = ngayNhap.value.trim() ? Number(ngayNhap.value.trim()) : NaN;
    const thang = thangNhap.value.trim() ? Number(thangNhap.value.trim()) : NaN;
    const nam = namNhap.value.trim() ? Number(namNhap.value.trim()) : NaN;

    const result = capNhatLich(ngay, thang, nam);
    if (!result.ok) {
        baoLoi(result.field, result.message);
    }
});
