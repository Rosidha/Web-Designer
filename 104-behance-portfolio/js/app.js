/*=========================================
    MOBILE MENU
=========================================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}

/*=========================================
    DARK MODE
=========================================*/

const themeBtn = document.querySelector(".theme-btn");

if(themeBtn){

    themeBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

        }

        else{

            themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

        }

    });

}

/*=========================================
    ACTIVE NAVIGATION
=========================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        if(window.scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});

/*=========================================
    SCROLL REVEAL
=========================================*/

const revealItems=document.querySelectorAll(

".project,.gallery-item,.category-card,.client-box,.stat-box,.testimonial-card,.info-box,.profile-card"

);

function reveal(){

    const trigger=window.innerHeight*0.85;

    revealItems.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        if(top<trigger){

            item.style.opacity="1";

            item.style.transform="translateY(0)";

        }

    });

}

revealItems.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(50px)";

    item.style.transition="0.7s ease";

});

window.addEventListener("scroll",reveal);

reveal();

/*=========================================
    CONTACT FORM
=========================================*/

const form=document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const inputs=form.querySelectorAll("input,textarea");

    let valid=true;

    inputs.forEach(input=>{

        if(input.value.trim()==""){

            valid=false;

        }

    });

    if(valid){

        alert("Message Sent Successfully!");

        form.reset();

    }

    else{

        alert("Please fill all fields.");

    }

});

}

/*=========================================
    SCROLL TO TOP
=========================================*/

const scrollTop=document.querySelector(".scroll-top");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        scrollTop.style.opacity="1";

        scrollTop.style.visibility="visible";

    }

    else{

        scrollTop.style.opacity="0";

        scrollTop.style.visibility="hidden";

    }

});

/*=========================================
    HERO IMAGE EFFECT
=========================================*/

const heroImage=document.querySelector(".hero-image img");

if(heroImage){

heroImage.addEventListener("mouseenter",()=>{

    heroImage.style.transform="scale(1.05) rotate(2deg)";

});

heroImage.addEventListener("mouseleave",()=>{

    heroImage.style.transform="scale(1) rotate(0deg)";

});

}

/*=========================================
    PROJECT HOVER
=========================================*/

const projects=document.querySelectorAll(".project");

projects.forEach(project=>{

    project.addEventListener("mouseenter",()=>{

        project.style.boxShadow="0 20px 40px rgba(23,105,255,.35)";

    });

    project.addEventListener("mouseleave",()=>{

        project.style.boxShadow="";

    });

});

/*=========================================
    GALLERY EFFECT
=========================================*/

const gallery=document.querySelectorAll(".gallery-item");

gallery.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="scale(1.03)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="scale(1)";

    });

});

/*=========================================
    COUNTER ANIMATION
=========================================*/

const counters=document.querySelectorAll(".stat-box h2");

counters.forEach(counter=>{

    const target=parseInt(counter.innerText);

    let count=0;

    const update=()=>{

        const speed=Math.ceil(target/40);

        count+=speed;

        if(count<target){

            counter.innerText=count+"+";

            requestAnimationFrame(update);

        }

        else{

            counter.innerText=target+"+";

        }

    };

    update();

});

/*=========================================
    PAGE LOADED
=========================================*/

window.addEventListener("load",()=>{

    console.log("Behance Portfolio Loaded Successfully");

});

/*=========================================
    END
=========================================*/