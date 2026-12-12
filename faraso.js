
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // Dark / Light Mode
    // =========================

    const themeButton = document.querySelector("#Dark_mood");

    function applyTheme(isDark) {
        document.body.classList.toggle("dark-mode", isDark);

        const themeIcon = themeButton?.querySelector("i");

        if (themeIcon) {
            themeIcon.classList.toggle("fa-sun", isDark);
            themeIcon.classList.toggle("fa-moon", !isDark);
        }

        themeButton?.setAttribute("aria-pressed", String(isDark));

        themeButton?.setAttribute(
            "aria-label",
            isDark ? "فعال‌کردن حالت روشن" : "فعال‌کردن حالت تاریک"
        );
    }

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("faraso-theme");
    } catch (error) {
        // Storage is unavailable
    }

    applyTheme(savedTheme === "dark");

    themeButton?.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark-mode");

        applyTheme(isDark);

        try {
            localStorage.setItem(
                "faraso-theme",
                isDark ? "dark" : "light"
            );
        } catch (error) {
            // Theme still works without storage
        }
    });


    // =========================
    // Mobile Navigation
    // =========================

    const navToggle = document.querySelector(".nav-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (navToggle && mainNav) {

        const navIcon = navToggle.querySelector("i");

        function closeMenu() {
            mainNav.classList.remove("is-open");

            navToggle.setAttribute("aria-expanded", "false");
            navToggle.setAttribute("aria-label", "باز کردن منو");

            navIcon?.classList.add("fa-bars");
            navIcon?.classList.remove("fa-xmark");
        }

        navToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("is-open");

            navToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            navToggle.setAttribute(
                "aria-label",
                isOpen ? "بستن منو" : "باز کردن منو"
            );

            navIcon?.classList.toggle("fa-bars", !isOpen);
            navIcon?.classList.toggle("fa-xmark", isOpen);
        });

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }


    // =========================
    // Newsletter
    // =========================

    const newsletterForm = document.querySelector(".newsletter-form");

    newsletterForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        alert(
            "برای فعال‌شدن خبرنامه، باید آن را به یک سرویس دریافت ایمیل متصل کنید."
        );
    });

});
