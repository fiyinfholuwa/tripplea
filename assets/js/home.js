document.getElementById("copyright-year").textContent = new Date().getFullYear();

function showToast(message, type = "success") {
    const toast = $("#toast");
    toast.removeClass("success error").addClass(type);
    toast.text(message).addClass("show");

    setTimeout(function () {
        toast.removeClass("show");
    }, 3000);
}

$("#consultationForm").on("submit", function (e) {
    e.preventDefault();

    $.ajax({
        url: "send_consultation.php",
        type: "POST",
        data: $(this).serialize(),
        success: function (response) {
            showToast(response, "success");
            $("#consultationForm")[0].reset();
        },
        error: function () {
            showToast("Something went wrong. Please try again.", "error");
        }
    });
});

// Keep hero controls scoped so they do not affect the other page carousels.
const heroElement = document.querySelector(".hero-slider");
if (heroElement && typeof Swiper !== "undefined") {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const autoplayButton = document.querySelector(".hero-autoplay");
    const heroSlider = new Swiper(heroElement, {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        speed: reducedMotion ? 0 : 650,
        autoHeight: true,
        autoplay: reducedMotion ? false : {
            delay: 6500,
            disableOnInteraction: true,
            pauseOnMouseEnter: true
        },
        navigation: { prevEl: ".hero-prev", nextEl: ".hero-next" },
        pagination: { el: ".hero-pagination", clickable: true },
        keyboard: { enabled: true, onlyInViewport: true },
        a11y: { enabled: true }
    });
    function updateAutoplayButton() {
        const running = heroSlider.autoplay.running;
        autoplayButton.textContent = running ? "Pause" : "Play";
        autoplayButton.setAttribute("aria-label", running ? "Pause slideshow" : "Play slideshow");
    }
    heroSlider.on("autoplayStart", updateAutoplayButton);
    heroSlider.on("autoplayStop", updateAutoplayButton);
    autoplayButton.addEventListener("click", () => {
        if (heroSlider.autoplay.running) {
            heroSlider.autoplay.stop();
        } else {
            heroSlider.params.autoplay = {
                delay: 6500, disableOnInteraction: true, pauseOnMouseEnter: true
            };
            heroSlider.autoplay.start();
        }
        updateAutoplayButton();
    });
    heroElement.addEventListener("focusin", () => heroSlider.autoplay.stop());
    updateAutoplayButton();
}
