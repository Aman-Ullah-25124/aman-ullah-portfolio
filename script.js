
/* ==========================================
   AMAN ULLAH PORTFOLIO - JAVASCRIPT
========================================== */


/* ==========================================
   1. NAVBAR ELEMENTS
========================================== */

const navbar = document.querySelector(".nav-container");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const menuBtn = document.querySelector("#menuBtn");


/* ==========================================
   2. MOBILE NAVBAR MENU
========================================== */

menuBtn.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("active");

    menuBtn.innerHTML = isOpen ? "✕" : "☰";

    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});


/* ==========================================
   3. CLOSE MENU AFTER CLICK
========================================== */

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuBtn.innerHTML = "☰";

        menuBtn.setAttribute("aria-label", "Open menu");

    });

});


/* ==========================================
   4. ACTIVE NAVBAR LINK
========================================== */

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* ==========================================
   5. NAVBAR SCROLL EFFECT
========================================== */

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* ==========================================
   6. SMOOTH SCROLLING
========================================== */

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


/* ==========================================
   7. DARK / LIGHT MODE
========================================== */

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    themeBtn.innerHTML = darkMode ? "🌙" : "☀️";

    localStorage.setItem("portfolioTheme", darkMode ? "dark" : "light");

});


/* ==========================================
   8. SAVE THEME
========================================== */

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeBtn.innerHTML = "🌙";

} else {

    themeBtn.innerHTML = "☀️";

}


/* ==========================================
   9. HERO TYPING ANIMATION
========================================== */

const mainTitle = document.querySelector("#main-title");

const roles = [
    "Front-End Developer",
    "UI Designer",
    "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingAnimation() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        mainTitle.textContent = currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typingAnimation, 1500);

            return;

        }

    } else {

        mainTitle.textContent = currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

    }

    setTimeout(typingAnimation, deleting ? 60 : 100);

}

typingAnimation();


/* ==========================================
   10. CURRENT YEAR
========================================== */

const currentYear = document.querySelector("#currentYear");

currentYear.textContent = new Date().getFullYear();


/* ==========================================
   11. BACK TO TOP
========================================== */

const backToTop = document.querySelector(".back-to-top");

backToTop.addEventListener("click", function (event) {

    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ==========================================
   12. CONTACT FORM VALIDATION
========================================== */

const contactForm = document.querySelector(".user-data");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.querySelector("#userName").value.trim();

    const email = document.querySelector("#userEmail").value.trim();

    const subject = document.querySelector("#subject").value.trim();

    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields!");

        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Please enter a valid email address!");

        return;

    }

    alert("Your form is valid! Connect an email service to send it.");

    contactForm.reset();

});


/* ==========================================
   13. COPY EMAIL
========================================== */

// Add id="copyEmail" to your Copy link button.

const copyEmailBtn = document.querySelector("#copyEmail");

if (copyEmailBtn) {

    copyEmailBtn.addEventListener("click", async function () {

        try {

            await navigator.clipboard.writeText("raiamanullah@gmail.com");

            copyEmailBtn.textContent = "Copied!";

        } catch (error) {

            alert("Could not copy email. Please copy it manually.");

        }

    });

}


/* ==========================================
   14. SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(
    ".about-text, .info-card, .skill-item, .project-item, .journey-item, .owner-data, .user-data"
);

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* ==========================================
   15. SCROLL PROGRESS BAR
========================================== */

window.addEventListener("scroll", function () {

    const scrollTop = window.scrollY;

    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    document.documentElement.style.setProperty(
        "--scroll-progress",
        progress + "%"
    );

});


/* ==========================================
   16. INITIAL NAVBAR ACTIVE LINK
========================================== */

function updateActiveLink() {

    const sections = document.querySelectorAll("main section[id]");

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(function (link) {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


/* ==========================================
   JAVASCRIPT COMPLETED
========================================== */
