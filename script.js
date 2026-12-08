
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});
// GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-card img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");

// Image पर क्लिक करने से बड़ी खुलेगी
galleryImages.forEach(function (img) {

    img.addEventListener("click", function () {

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

// Close बटन से बंद होगा
lightboxClose.addEventListener("click", function () {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

});

// बाहर क्लिक करने से बंद होगा
lightbox.addEventListener("click", function (e) {

    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }

});

// Escape key से बंद होगा
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        lightbox.classList.remove("active");
    }

});