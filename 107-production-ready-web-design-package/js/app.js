/*=========================================
        MOBILE MENU
=========================================*/

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}

/*=========================================
        STICKY HEADER
=========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});

/*=========================================
        DARK MODE
=========================================*/

const themeBtn = document.querySelector(".theme-btn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        } else {

            themeBtn.innerHTML =
                '<i class="fa-solid fa-moon"></i>';

        }

    });

}

/*=========================================
        ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

            navbar.classList.remove("active");
        }

    });

});

/*=========================================
        SCROLL TO TOP
=========================================*/

const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if (!scrollTopBtn) return;

    if (window.scrollY > 300) {

        scrollTopBtn.style.opacity = "1";
        scrollTopBtn.style.visibility = "visible";

    } else {

        scrollTopBtn.style.opacity = "0";
        scrollTopBtn.style.visibility = "hidden";

    }

});

/*=========================================
        CONTACT FORM
=========================================*/

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = form.querySelector('input[type="text"]');
        const email = form.querySelector('input[type="email"]');
        const message = form.querySelector("textarea");

        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {

            alert("Please fill all required fields.");

            return;
        }

        alert("✅ Message Sent Successfully!");

        form.reset();

    });

}

/*=========================================
        COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".stat-card h2");

function startCounter() {

    counters.forEach(counter => {

        const target = parseInt(counter.innerText);
        const suffix = counter.innerText.replace(/[0-9]/g, "");

        let count = 0;

        function updateCounter() {

            const speed = Math.ceil(target / 40);

            count += speed;

            if (count < target) {

                counter.innerText = count + suffix;

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target + suffix;

            }

        }

        updateCounter();

    });

}

startCounter();

/*=========================================
        SCROLL REVEAL
=========================================*/

const revealItems = document.querySelectorAll(
".service-card, .feature-box, .portfolio-card, .team-card, .testimonial-card, .highlight-card, .company-card"
);

revealItems.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "0.7s ease";

});

function revealOnScroll() {

    revealItems.forEach(item => {

        const position = item.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/*=========================================
        HERO IMAGE EFFECT
=========================================*/

const heroImage = document.querySelector(".hero-image img");

if (heroImage) {

    heroImage.addEventListener("mouseenter", () => {

        heroImage.style.transform = "scale(1.05)";

    });

    heroImage.addEventListener("mouseleave", () => {

        heroImage.style.transform = "scale(1)";

    });

}

/*=========================================
        PAGE LOADED
=========================================*/

window.addEventListener("load", () => {

    console.log("✅ Production Ready Web Design Loaded Successfully");

});