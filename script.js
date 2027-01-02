/* =========================================================
   AMAN ULLAH | PORTFOLIO JAVASCRIPT
   Complete Interactive Functionality
========================================================= */

"use strict";

/* =========================
   1. DOM ELEMENTS
========================= */

const navbar = document.querySelector(".nav-container");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

const menuBtn = document.querySelector("#menuBtn");
const themeBtn = document.querySelector("#themeBtn");
const mainTitle = document.querySelector("#main-title");

const currentYear = document.querySelector("#currentYear");
const backToTop = document.querySelector(".back-to-top");

const contactForm = document.querySelector("#contactForm");
const copyEmailBtn = document.querySelector("#copyEmail");
const sendMessageBtn = document.querySelector("#sendMessageBtn");

const EMAIL_ADDRESS = "raiamanullah25124@gmail.com";

const EMAILJS_PUBLIC_KEY = "b9daBfMQ6nM0Q-mMw";
const EMAILJS_SERVICE_ID = "service_9d8xmr6";
const EMAILJS_TEMPLATE_ID = "zk33adu";

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================
   2. EMAILJS INITIALIZATION
========================= */

if (window.emailjs) {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}


/* =========================
   3. MOBILE NAVBAR
========================= */

function closeMenu() {

    if (!navMenu || !menuBtn) return;

    navMenu.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuBtn.innerHTML =
        '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}


if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuBtn.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        menuBtn.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

}


navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        closeMenu();

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* =========================
   4. NAVBAR SCROLL
========================= */

function updateNavbar() {

    if (navbar) {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    let activeId = "home";

    const marker = window.scrollY + 150;

    sections.forEach((section) => {

        if (marker >= section.offsetTop) {
            activeId = section.id;
        }

    });

    navLinks.forEach((link) => {

        const active =
            link.getAttribute("href") === `#${activeId}`;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    document.documentElement.style.setProperty(
        "--scroll-progress",
        `${progress}%`
    );

}


window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
);


window.addEventListener("resize", () => {

    if (window.innerWidth > 991) {
        closeMenu();
    }

});


updateNavbar();


/* =========================
   5. DARK / LIGHT MODE
========================= */

function setTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark-mode",
        isDark
    );

    if (themeBtn) {

        themeBtn.textContent = isDark ? "🌙" : "☀️";

        themeBtn.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeBtn.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }

}


let savedTheme = "light";

try {

    savedTheme =
        localStorage.getItem("portfolioTheme") || "light";

} catch (error) {

    savedTheme = "light";

}


setTheme(savedTheme);


if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        const nextTheme =
            document.body.classList.contains("dark-mode")
                ? "light"
                : "dark";

        setTheme(nextTheme);

        try {

            localStorage.setItem(
                "portfolioTheme",
                nextTheme
            );

        } catch (error) {

            console.warn(
                "Theme preference could not be saved.",
                error
            );

        }

    });

}


/* =========================
   6. HERO TYPING ANIMATION
========================= */

if (mainTitle) {

    const roles = [
        "Front-End Developer",
        "UI Designer",
        "Web Developer"
    ];

    if (prefersReducedMotion) {

        mainTitle.textContent = roles[0];

    } else {

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let deleting = false;

        function typeRole() {

            const role = roles[roleIndex];

            if (deleting) {

                charIndex--;

                mainTitle.textContent =
                    role.substring(0, charIndex);

            } else {

                charIndex++;

                mainTitle.textContent =
                    role.substring(0, charIndex);

            }

            let delay = deleting ? 45 : 85;

            if (!deleting && charIndex >= role.length) {

                deleting = true;
                delay = 1500;

            } else if (deleting && charIndex <= 0) {

                deleting = false;

                roleIndex =
                    (roleIndex + 1) % roles.length;

                delay = 350;

            }

            window.setTimeout(typeRole, delay);

        }

        window.setTimeout(typeRole, 1800);

    }

}


/* =========================
   7. FOOTER YEAR
========================= */

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================
   8. BACK TO TOP
========================= */

if (backToTop) {

    backToTop.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: prefersReducedMotion
                ? "auto"
                : "smooth"

        });

    });

}


/* =========================
   9. SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(

    ".about-text, " +
    ".info-card, " +
    ".skill-item, " +
    ".project-item, " +
    ".journey-item, " +
    ".owner-data, " +
    ".user-data"

);


if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {

    revealElements.forEach((element) => {
        element.classList.add("show");
    });

} else {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


/* =========================
   10. PROJECT FILTERING
========================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(
        ".projects-container .project-item"
    );


filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((item) => {

            const isActive = item === button;

            item.classList.toggle(
                "active",
                isActive
            );

            item.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        projectCards.forEach((card) => {

            const column = card.closest(
                ".col-12, .col-md-6, .col-lg-4"
            );

            const category = card.dataset.category;

            const shouldShow =
                selectedFilter === "all" ||
                category === selectedFilter;

            if (column) {

                column.classList.add("project-column");

                column.classList.toggle(
                    "is-hidden",
                    !shouldShow
                );

            }

        });

    });

});


/* =========================
   11. COPY EMAIL
========================= */

if (copyEmailBtn) {

    copyEmailBtn.addEventListener(
        "click",
        async () => {

            try {

                await navigator.clipboard.writeText(
                    EMAIL_ADDRESS
                );

                const original =
                    copyEmailBtn.innerHTML;

                copyEmailBtn.textContent = "Copied!";

                window.setTimeout(() => {

                    copyEmailBtn.innerHTML = original;

                }, 1800);

            } catch (error) {

                window.prompt(
                    "Copy this email address:",
                    EMAIL_ADDRESS
                );

            }

        }
    );

}


/* =========================
   12. CONTACT FORM - EMAILJS
========================= */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            if (!window.emailjs) {

                alert(
                    "Email service is not loaded. Please refresh the page and try again."
                );

                return;

            }


            const name =
                document.querySelector("#userName")?.value.trim() || "";

            const email =
                document.querySelector("#userEmail")?.value.trim() || "";

            const subject =
                document.querySelector("#subject")?.value.trim() || "";

            const message =
                document.querySelector("#message")?.value.trim() || "";


            if (!name || !email || !subject || !message) {

                alert("Please complete all fields.");

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }


            const originalButtonHTML =
                sendMessageBtn
                    ? sendMessageBtn.innerHTML
                    : "";


            if (sendMessageBtn) {

                sendMessageBtn.disabled = true;

                sendMessageBtn.textContent = "Sending...";

            }


            const templateParams = {

                from_name: name,

                from_email: email,

                subject: subject,

                message: message

            };


            try {

                await emailjs.send(

                    EMAILJS_SERVICE_ID,

                    EMAILJS_TEMPLATE_ID,

                    templateParams

                );

                alert(
                    "Your message has been sent successfully. Thank you!"
                );

                contactForm.reset();

            } catch (error) {

                console.error(
                    "EmailJS send error:",
                    error
                );

                alert(
                    "Sorry, your message could not be sent. Please try again in a moment."
                );

            } finally {

                if (sendMessageBtn) {

                    sendMessageBtn.disabled = false;

                    sendMessageBtn.innerHTML =
                        originalButtonHTML;

                }

            }

        }
    );

}


/* =========================
   JAVASCRIPT READY
========================= */

console.log(
    "Aman Ullah Portfolio JavaScript Loaded Successfully!"
);
