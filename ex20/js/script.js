(function () {
    const EFFECT_CLASSES = [
        "effect-gray",
        "effect-xray",
        "effect-invert",
        "effect-fliph",
        "effect-flipv",
        "effect-glow",
        "effect-shadow",
        "effect-bold-shadow",
        "effect-drop-shadow",
        "effect-blur",
        "effect-wave",
        "effect-mask",
        "effect-alpha"
    ];

    function init() {
        const previewImg = document.getElementById("preview-image");
        const controlsEl = document.getElementById("effect-controls");
        const statusEl = document.getElementById("effect-status");
        const buttons = controlsEl.querySelectorAll(".effect-btn");

        controlsEl.addEventListener("click", function (event) {
            const btn = event.target.closest(".effect-btn");
            if (!btn) {
                return;
            }

            const effect = btn.dataset.effect;
            if (!effect) {
                return;
            }

            EFFECT_CLASSES.forEach(function (cls) {
                previewImg.classList.remove(cls);
            });
            previewImg.classList.add(`effect-${effect}`);

            buttons.forEach(function (item) {
                const isSelected = item === btn;
                item.classList.toggle("is-active", isSelected);
                item.setAttribute("aria-pressed", String(isSelected));
            });

            statusEl.textContent = `Hiệu ứng đang chọn: ${btn.textContent.trim()}`;
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();
