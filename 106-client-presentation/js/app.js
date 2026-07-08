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

    if (window.scrollY > 60) {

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

const scrollTop = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if (!scrollTop) return;

    if (window.scrollY > 350) {

        scrollTop.style.opacity = "1";
        scrollTop.style.visibility = "visible";

    } else {

        scrollTop.style.opacity = "0";
        scrollTop.style.visibility = "hidden";

    }

});

/*=========================================
    SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*=========================================
    CONTACT FORM
=========================================*/

const contactForm = document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit",function(e){

        e.preventDefault();

        const inputs = contactForm.querySelectorAll(
            "input, textarea"
        );

        let valid = true;

        inputs.forEach(input=>{

            if(input.hasAttribute("required")
                && input.value.trim()===""){

                valid=false;

            }

        });

        if(valid){

            alert("✅ Thank you! Your proposal request has been sent.");

            contactForm.reset();

        }else{

            alert("Please complete all required fields.");

        }

    });

}

/*=========================================
    FAQ ACCORDION
=========================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const answer = item.querySelector("p");

    if(answer){

        answer.style.display="none";

    }

    item.addEventListener("click",()=>{

        if(!answer) return;

        if(answer.style.display==="block"){

            answer.style.display="none";

        }else{

            document.querySelectorAll(".faq-item p")
            .forEach(p=>p.style.display="none");

            answer.style.display="block";

        }

    });

});

/*=========================================
    COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".stat-card h2");

counters.forEach(counter=>{

    const text = counter.innerText;

    const target = parseInt(text);

    let count = 0;

    function update(){

        const speed = Math.ceil(target / 40);

        count += speed;

        if(count < target){

            counter.innerText = count + "+";

            requestAnimationFrame(update);

        }else{

            counter.innerText = text;

        }

    }

    update();

});

/*=========================================
    SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(

".service-card,.feature-box,.timeline-item,.price-card,.testimonial-card,.highlight-card,.company-card"

);

reveals.forEach(item=>{

    item.style.opacity="0";
    item.style.transform="translateY(40px)";
    item.style.transition=".7s ease";

});

function revealElements(){

    const windowHeight = window.innerHeight;

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < windowHeight - 100){

            item.style.opacity="1";
            item.style.transform="translateY(0)";

        }

    });

}

window.addEventListener("scroll",revealElements);

revealElements();

/*=========================================
    CARD HOVER EFFECT
=========================================*/

const cards = document.querySelectorAll(

".service-card,.feature-box,.price-card,.testimonial-card,.company-card"

);

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});

/*=========================================
    HERO IMAGE EFFECT
=========================================*/

const heroImage = document.querySelector(".hero-image img");

if(heroImage){

    heroImage.addEventListener("mouseenter",()=>{

        heroImage.style.transform="scale(1.05) rotate(2deg)";

    });

    heroImage.addEventListener("mouseleave",()=>{

        heroImage.style.transform="scale(1) rotate(0deg)";

    });

}

/*=========================================
    PAGE LOADED
=========================================*/

window.addEventListener("load",()=>{

    console.log("✅ Client Presentation Website Loaded Successfully");

});