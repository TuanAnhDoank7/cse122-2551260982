(function () {
    const STORAGE_KEY = "cse122-ex22-theme";

    function readSavedTheme() {
        try {
            return window.localStorage.getItem(STORAGE_KEY);
        } catch (err) {
            return null;
        }
    }

    function saveTheme(mode) {
        try {
            window.localStorage.setItem(STORAGE_KEY, mode);
        } catch (err) {
            // Ignore storage errors in restricted browsing contexts
        }
    }

    function init() {
        const toggleBtn = document.getElementById("theme-toggle");
        const statusEl = document.getElementById("theme-status");

        function applyTheme(isDark) {
            document.body.classList.toggle("toi", isDark);
            document.body.classList.toggle("light-mode", !isDark);
            toggleBtn.setAttribute("aria-checked", String(isDark));
            statusEl.textContent = isDark
                ? "Đây là giao diện ở chế độ TỐI (đang bật)."
                : "Đây là giao diện ở chế độ SÁNG (đang bật).";
        }

        const saved = readSavedTheme();
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initialDark = saved ? saved === "dark" : prefersDark;

        applyTheme(initialDark);

        toggleBtn.addEventListener("click", function () {
            const nextDark = !document.body.classList.contains("toi");
            applyTheme(nextDark);
            saveTheme(nextDark ? "dark" : "light");
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();
