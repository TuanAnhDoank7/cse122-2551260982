(function () {
    const wonders = [
        {
            title: "1. Vịnh Hạ Long",
            description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
            image: "images/1-vinh-ha-long.jpg",
            alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi trên mặt nước xanh",
            width: 600,
            height: 400
        },
        {
            title: "2. Hang Sơn Đoòng",
            description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
            image: "images/2-son-doong.jpg",
            alt: "Không gian kỳ vĩ bên trong Hang Sơn Đoòng",
            width: 678,
            height: 453
        },
        {
            title: "3. Thác Bản Giốc",
            description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
            image: "images/3-thac-ban-gioc.jpg",
            alt: "Dòng nước trắng xóa đổ xuống tại Thác Bản Giốc, Cao Bằng",
            width: 447,
            height: 447
        },
        {
            title: "4. Fansipan",
            description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
            image: "images/4-fansipan.jpg",
            alt: "Đỉnh núi Fansipan hùng vĩ giữa biển mây ở Lào Cai",
            width: 749,
            height: 516
        },
        {
            title: "5. Đồng bằng sông Cửu Long",
            description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
            image: "images/5-mekong.jpg",
            alt: "Khung cảnh sông nước miệt vườn tại Đồng bằng sông Cửu Long",
            width: 679,
            height: 452
        },
        {
            title: "6. Động Phong Nha",
            description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
            image: "images/6-phong-nha.jpg",
            alt: "Thạch nhũ lung linh trong Động Phong Nha",
            width: 548,
            height: 364
        }
    ];

    function renderWonders() {
        const gridEl = document.getElementById("wonder-grid");
        const fragment = document.createDocumentFragment();

        wonders.forEach(function (wonder) {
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
    }

    document.addEventListener("DOMContentLoaded", renderWonders);
})();
