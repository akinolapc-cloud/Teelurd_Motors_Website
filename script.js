window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const searchInput = document.getElementById("searchInput");
const carCards = document.querySelectorAll(".car-card");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    carCards.forEach(card => {
        const brand = card.dataset.brand.toLowerCase();

        if (brand.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
