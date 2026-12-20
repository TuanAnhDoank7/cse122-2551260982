# ex25 — Bootstrap Travel Page (Navbar & Grid)

## Description

Course exercise "Bài 25": a CSE.TLU Travel landing page built with Bootstrap
utility classes instead of hand-written layout CSS — a primary navbar, a hero
panel and three destination cards on the 12-column grid.

- Bootstrap 5.3.9 CSS and `bootstrap.bundle.min.js` plus Bootstrap Icons 1.13.2
  are loaded from the jsDelivr CDN; nothing is downloaded into the folder.
- `<nav class="navbar navbar-expand-lg navbar-dark bg-primary">` holds the
  `.navbar-brand.fw-bold` on the left and a `.navbar-nav.ms-auto` list on the
  right, so the menu hugs the edge.
- The mobile menu is a real Bootstrap component: `.navbar-toggler` with
  `data-bs-toggle="collapse"` targets `.collapse.navbar-collapse#menu-chinh`,
  which is why the JS bundle is included.
- The hero is `.p-4.mb-4.bg-white.rounded-3.shadow-sm` with
  `h1.display-6.fw-bold.text-primary` and a `.text-muted.mb-0` lead.
- `.row.g-4` divides the 12 columns into three `.col-md-4` cards on screens
  `>= 768px`; below that the columns fall back to full width and stack.
- Each card is `.card.h-100.shadow-sm` so all three stay the same height, with
  `.card-img-top`, `h5.card-title`, `.card-text.text-muted` and a
  `.btn.btn-outline-primary.btn-sm`.
- `css/style.css` overrides exactly one thing: `.card-img-top` is fixed to
  `180px` with `object-fit: cover`, because the source photos have different
  aspect ratios.
- Icons come from Bootstrap Icons (`bi-bank2`, `bi-compass`, `bi-geo-alt-fill`,
  `bi-arrow-right`, `bi-bootstrap-fill`) and inherit the text colour.
- `<footer class="bg-dark.text-white.text-center.py-3">` closes the page.

## Installation & Run

```bash
git clone https://github.com/TuanAnhDoank7/cse122-2551260982.git
cd cse122-2551260982/ex25
```

Open `index.html` in Chrome or Edge. The page needs an internet connection the
first time because Bootstrap is fetched from the CDN.

## Usage

1. Load the page and check the three cards sit in one row of thirds.
2. Narrow the window below 768px: the cards stack one per row.
3. Narrow further, below the `navbar-expand-lg` breakpoint, and press the
   hamburger button to open and close the collapsed menu.
4. Click "Điểm đến" to see `scroll-behavior: smooth` glide to the card row.
5. Hover a card image: the photo keeps its 180px height because of
   `object-fit: cover`.

## Screenshot

![ex25 result](images/ket-qua.png)

*Figure: ex25 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Đoàn Văn Tuấn Anh
- **Student ID:** `2551260982`
- **Email:** muizmusic2k7@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/TuanAnhDoank7
