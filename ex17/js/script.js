(function () {
    const formEl = document.getElementById("register-form");
    const fullNameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const statusEl = document.getElementById("form-status");

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldState(inputEl, feedbackEl, isValid, message) {
        inputEl.classList.remove("is-valid", "is-invalid");
        feedbackEl.classList.remove("is-valid", "is-invalid");

        if (isValid) {
            inputEl.classList.add("is-valid");
            inputEl.setAttribute("aria-invalid", "false");
            feedbackEl.classList.add("is-valid");
            feedbackEl.removeAttribute("role");
            feedbackEl.textContent = message;
        } else {
            inputEl.classList.add("is-invalid");
            inputEl.setAttribute("aria-invalid", "true");
            feedbackEl.classList.add("is-invalid");
            feedbackEl.setAttribute("role", "alert");
            feedbackEl.textContent = message;
        }
    }

    function validateFullName() {
        const value = fullNameInput.value.trim();
        const feedbackEl = document.getElementById("full-name-feedback");

        if (!value) {
            setFieldState(fullNameInput, feedbackEl, false, "✗ Họ và tên không được để trống");
            return false;
        }
        if (value.length < 2) {
            setFieldState(fullNameInput, feedbackEl, false, "✗ Họ và tên phải có ít nhất 2 ký tự");
            return false;
        }

        setFieldState(fullNameInput, feedbackEl, true, "✓ Hợp lệ");
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        const feedbackEl = document.getElementById("email-feedback");

        if (!value) {
            setFieldState(emailInput, feedbackEl, false, "✗ Email không được để trống");
            return false;
        }
        if (!EMAIL_REGEX.test(value)) {
            const msg = value.includes("@")
                ? "✗ Email không hợp lệ (thiếu tên miền)"
                : "✗ Email không đúng định dạng";
            setFieldState(emailInput, feedbackEl, false, msg);
            return false;
        }

        setFieldState(emailInput, feedbackEl, true, "✓ Hợp lệ");
        return true;
    }

    function validatePassword() {
        const value = passwordInput.value;
        const feedbackEl = document.getElementById("password-feedback");

        if (!value) {
            setFieldState(passwordInput, feedbackEl, false, "✗ Mật khẩu không được để trống");
            return false;
        }
        if (value.length < 6) {
            setFieldState(passwordInput, feedbackEl, false, "✗ Mật khẩu phải có ít nhất 6 ký tự");
            return false;
        }

        setFieldState(passwordInput, feedbackEl, true, "✓ Hợp lệ");
        return true;
    }

    function validateConfirmPassword() {
        const value = confirmPasswordInput.value;
        const passwordValue = passwordInput.value;
        const feedbackEl = document.getElementById("confirm-password-feedback");

        if (!value) {
            setFieldState(confirmPasswordInput, feedbackEl, false, "✗ Vui lòng xác nhận mật khẩu");
            return false;
        }
        if (value !== passwordValue) {
            setFieldState(confirmPasswordInput, feedbackEl, false, "✗ Mật khẩu xác nhận không khớp");
            return false;
        }

        setFieldState(confirmPasswordInput, feedbackEl, true, "✓ Hợp lệ");
        return true;
    }

    function clearStatus() {
        statusEl.hidden = true;
        statusEl.textContent = "";
        statusEl.classList.remove("is-success");
    }

    function init() {
        fullNameInput.addEventListener("input", function () {
            clearStatus();
            validateFullName();
        });

        emailInput.addEventListener("input", function () {
            clearStatus();
            validateEmail();
        });

        passwordInput.addEventListener("input", function () {
            clearStatus();
            validatePassword();
            if (
                confirmPasswordInput.value.length > 0 ||
                confirmPasswordInput.classList.contains("is-valid") ||
                confirmPasswordInput.classList.contains("is-invalid")
            ) {
                validateConfirmPassword();
            }
        });

        confirmPasswordInput.addEventListener("input", function () {
            clearStatus();
            validateConfirmPassword();
        });

        formEl.addEventListener("submit", function (event) {
            event.preventDefault();

            const results = [
                { input: fullNameInput, ok: validateFullName() },
                { input: emailInput, ok: validateEmail() },
                { input: passwordInput, ok: validatePassword() },
                { input: confirmPasswordInput, ok: validateConfirmPassword() }
            ];

            const firstInvalid = results.find(function (item) {
                return !item.ok;
            });

            if (firstInvalid) {
                clearStatus();
                firstInvalid.input.focus();
                return;
            }

            statusEl.textContent = "✓ Đăng ký tài khoản thành công!";
            statusEl.classList.add("is-success");
            statusEl.hidden = false;
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();
