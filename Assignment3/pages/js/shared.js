const page = document.body.dataset.page;

const homeLink = page === "home" ? "index.html" : "../../index.html";
const wardrobeLink = page === "home" ? "pages/html/wardrobe.html" : "wardrobe.html";
const insightLink = page === "home" ? "pages/html/insight.html" : "insight.html";

const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");

if (header) {
    header.innerHTML = `
        <header>
            <div class="logo">VISION</div>
            <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
            <nav>
                <a href="${homeLink}">Home</a>
                <a href="${wardrobeLink}">Wardrobe</a>
                <a href="${insightLink}">New Insight</a>
            </nav>
        </header>
    `;

    const menuButton = header.querySelector(".menu-toggle");
    const nav = header.querySelector("nav");

    menuButton.addEventListener("click", () => {
        nav.classList.toggle("active");
        menuButton.setAttribute(
            "aria-expanded",
            nav.classList.contains("active")
        );
    });
}

if (footer) {
    footer.innerHTML = `
        <footer>
            <p>© VISION Wardrobe</p>
        </footer>
    `;
}

export function loadLazyImages() {
    const images = document.querySelectorAll("img[data-src]");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.src;
                    image.removeAttribute("data-src");
                    observer.unobserve(image);
                }
            });
        });

        images.forEach(image => observer.observe(image));
    } else {
        images.forEach(image => {
            image.src = image.dataset.src;
            image.removeAttribute("data-src");
        });
    }
}
