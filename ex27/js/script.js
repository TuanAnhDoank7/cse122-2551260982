(() => {
    const dialogEl = document.getElementById("md");
    const titleEl = document.getElementById("mdTitle");
    const bodyEl = document.getElementById("mdBody");
    const detailButtons = document.querySelectorAll('[data-bs-target="#md"]');

    const fillDialogFromTrigger = (trigger) => {
        if (!trigger) {
            return;
        }
        const title = trigger.dataset.title || "Chi tiết điểm đến";
        const info = trigger.dataset.info || "";
        titleEl.textContent = title;
        bodyEl.textContent = info;
    };

    dialogEl.addEventListener("show.bs.dialog", (event) => {
        fillDialogFromTrigger(event.relatedTarget);
    });

    detailButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            fillDialogFromTrigger(btn);
        });
    });
})();
