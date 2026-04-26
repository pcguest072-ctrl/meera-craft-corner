// MENU
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.onclick = () => mobileMenu.classList.add("open");
closeBtn.onclick = () => mobileMenu.classList.remove("open");

// CLOSE MENU ON CLICK
document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.onclick = () => mobileMenu.classList.remove("open");
});

// DARK MODE
const toggle = document.querySelector(".dark-toggle");
toggle.onclick = () => {
    document.body.classList.toggle("dark-mode");
    toggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
};

// LIGHTBOX
const lightbox = document.querySelector(".lightbox-content");
const images = document.querySelectorAll(".gallery-grid img");

images.forEach(img => {
    img.onclick = () => {
        lightbox.classList.add("active");
        lightbox.innerHTML = `
            <span class="close-lightbox">✕</span>
            <img src="${img.src}">
        `;
        document.querySelector(".close-lightbox").onclick = closeBox;
    };
});

function closeBox() {
    lightbox.classList.remove("active");
    lightbox.innerHTML = "";
}

lightbox.onclick = (e) => {
    if (e.target === lightbox) closeBox();
};