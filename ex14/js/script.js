(() => {
    const wonders = window.WONDERS_DATA || [];

    const renderWonders = () => {
        const gridEl = document.getElementById("wonder-grid");
        if (!gridEl) {
            return;
        }

        const fragment = document.createDocumentFragment();

        wonders.forEach((wonder) => {
            const card = document.createElement("article");
            card.className = "wonder-card";

            const img = document.createElement("img");
            img.src = wonder.image;
            img.alt = wonder.alt;
            img.width = wonder.width;
            img.height = wonder.height;
            img.loading = "lazy";

            const content = document.createElement("div");
            content.className = "wonder-content";

            const heading = document.createElement("h2");
            heading.textContent = wonder.title;

            const desc = document.createElement("p");
            desc.textContent = wonder.description;

            content.appendChild(heading);
            content.appendChild(desc);
            card.appendChild(img);
            card.appendChild(content);
            fragment.appendChild(card);
        });

        gridEl.appendChild(fragment);
    };

    renderWonders();
})();
