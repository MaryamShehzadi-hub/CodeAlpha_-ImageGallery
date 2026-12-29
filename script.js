
const images = document.querySelectorAll(".gallery img");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;
let visibleImages = Array.from(images);

function showImage(index) {
    if (visibleImages.length === 0) return;

    currentIndex = index;
    lightboxImg.src = visibleImages[currentIndex].src;
    lightbox.style.display = "flex";
}

images.forEach(image => {
    image.addEventListener("click", () => {
        currentIndex = visibleImages.indexOf(image);
        showImage(currentIndex);
    });
});

nextBtn.addEventListener("click", () => {
    if (visibleImages.length === 0) return;

    currentIndex = (currentIndex + 1) % visibleImages.length;
    showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
    if (visibleImages.length === 0) return;

    currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    showImage(currentIndex);
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        images.forEach(image => {
            const showImage =
                filter === "all" ||
                image.dataset.category === filter;

            image.parentElement.classList.toggle("hide", !showImage);
        });

        visibleImages = Array.from(images).filter(image =>
            !image.parentElement.classList.contains("hide")
        );

        lightbox.style.display = "none";
    });
});

document.addEventListener("keydown", event => {
    if (lightbox.style.display === "flex") {
        if (event.key === "ArrowRight") {
            nextBtn.click();
        }

        if (event.key === "ArrowLeft") {
            prevBtn.click();
        }

        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }
    }
});
