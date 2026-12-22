(() => {
    const paginationEl = document.getElementById("student-pagination");
    const prevItem = document.getElementById("page-prev-item");
    const nextItem = document.getElementById("page-next-item");
    const prevBtn = prevItem.querySelector("button");
    const nextBtn = nextItem.querySelector("button");
    const pageButtons = paginationEl.querySelectorAll("[data-page]");
    const statusEl = document.getElementById("page-status");

    const totalPages = pageButtons.length;
    let currentPage = 1;

    const setActivePage = (page) => {
        currentPage = Math.max(1, Math.min(totalPages, page));

        pageButtons.forEach((btn) => {
            const btnPage = Number(btn.dataset.page);
            const item = btn.closest(".page-item");
            const isActive = btnPage === currentPage;

            item.classList.toggle("active", isActive);
            if (isActive) {
                btn.setAttribute("aria-current", "page");
            } else {
                btn.removeAttribute("aria-current");
            }
        });

        const atStart = currentPage === 1;
        const atEnd = currentPage === totalPages;

        prevItem.classList.toggle("disabled", atStart);
        prevBtn.disabled = atStart;
        nextItem.classList.toggle("disabled", atEnd);
        nextBtn.disabled = atEnd;

        statusEl.textContent = `Đang xem trang ${currentPage} / ${totalPages}`;
    };

    paginationEl.addEventListener("click", (event) => {
        const btn = event.target.closest("button");
        if (!btn || btn.disabled) {
            return;
        }

        if (btn.dataset.action === "prev") {
            setActivePage(currentPage - 1);
            return;
        }
        if (btn.dataset.action === "next") {
            setActivePage(currentPage + 1);
            return;
        }
        if (btn.dataset.page) {
            setActivePage(Number(btn.dataset.page));
        }
    });
})();
