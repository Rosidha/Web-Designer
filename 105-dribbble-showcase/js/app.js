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

        const sectionTop = section.offsetTop - 120;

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

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs =
            contactForm.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                valid = false;

            }

        });

        if (valid) {

            alert("✅ Message Sent Successfully!");

            contactForm.reset();

        } else {

            alert("Please fill all fields.");

        }

    });

}

/*=========================================
    HERO IMAGE EFFECT
=========================================*/

const heroImage =
document.querySelector(".hero-image img");

if (heroImage) {

    heroImage.addEventListener("mouseenter", () => {

        heroImage.style.transform =
        "scale(1.05) rotate(2deg)";

    });

    heroImage.addEventListener("mouseleave", () => {

        heroImage.style.transform =
        "scale(1) rotate(0deg)";

    });

}

/*=========================================
    CARD HOVER EFFECT
=========================================*/

const cards = document.querySelectorAll(

".design-card,.collection-card,.category-card,.shot,.trend-item"

);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

/*=========================================
    SCROLL REVEAL ANIMATION
=========================================*/

const revealItems = document.querySelectorAll(

".design-card,.trend-item,.category-card,.collection-card,.shot,.about-container,.contact-form"

);

function revealAnimation() {

    const windowHeight = window.innerHeight;

    revealItems.forEach(item => {

        const itemTop = item.getBoundingClientRect().top;

        if (itemTop < windowHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

revealItems.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = ".7s ease";

});

window.addEventListener("scroll", revealAnimation);

revealAnimation();

/*=========================================
    COUNTER ANIMATION
=========================================*/

const counters =
document.querySelectorAll(".stat-card h2");

counters.forEach(counter => {

    const text = counter.innerText;

    const target = parseInt(text);

    let count = 0;

    function updateCounter() {

        const speed = Math.ceil(target / 40);

        count += speed;

        if (count < target) {

            counter.innerText = count + "+";

            requestAnimationFrame(updateCounter);

        } else {

            if (text.includes("+")) {

                counter.innerText = target + "+";

            } else {

                counter.innerText = text;

            }

        }

    }

    updateCounter();

});

/*=========================================
    SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target =
        document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*=========================================
    PAGE LOAD
=========================================*/

window.addEventListener("load", () => {

    console.log("✅ Dribbble Showcase Loaded Successfully");

});

/*=========================================
    END OF FILE
=========================================*/