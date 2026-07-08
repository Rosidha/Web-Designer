// ================================
// BlueTech Dashboard JavaScript
// ================================

// ---------- Live Clock ----------

function updateClock() {

    const clock = document.getElementById("clock");

    const now = new Date();

    const options = {
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };

    clock.innerHTML = now.toLocaleTimeString("en-US", options);

}

setInterval(updateClock, 1000);

updateClock();


// ---------- Dark Mode ----------

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = "☀";

    } else {

        themeBtn.innerHTML = "🌙";

    }

});


// ---------- Search Filter ----------

const searchInput = document.querySelector(".search input");

const menuItems = document.querySelectorAll(".sidebar li");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    menuItems.forEach(item => {

        if (item.innerText.toLowerCase().includes(value)) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });

});


// ---------- Sidebar Active ----------

menuItems.forEach(item => {

    item.addEventListener("click", function () {

        menuItems.forEach(li => {

            li.classList.remove("active");

        });

        this.classList.add("active");

    });

});


// ---------- Welcome Animation ----------

window.addEventListener("load", function () {

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform = "translateY(40px)";

        setTimeout(() => {

            card.style.transition = ".8s";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 250);

    });

});


// ---------- Animate SVG Chart ----------

const polyline = document.querySelector("polyline");

if (polyline) {

    const length = polyline.getTotalLength();

    polyline.style.strokeDasharray = length;

    polyline.style.strokeDashoffset = length;

    setTimeout(() => {

        polyline.style.transition = "stroke-dashoffset 2.5s ease";

        polyline.style.strokeDashoffset = "0";

    }, 500);

}


// ---------- Circular Progress ----------

const circles = document.querySelectorAll(".circle");

circles.forEach(circle => {

    const percent = circle.dataset.percent;

    circle.innerHTML = "<span>" + percent + "%</span>";

});


// ---------- Employee Table Hover ----------

const rows = document.querySelectorAll("table tr");

rows.forEach((row, index) => {

    if (index !== 0) {

        row.addEventListener("mouseenter", () => {

            row.style.background = "#eef5ff";

        });

        row.addEventListener("mouseleave", () => {

            row.style.background = "transparent";

        });

    }

});


// ---------- Schedule Hover ----------

const scheduleItems = document.querySelectorAll(".schedule li");

scheduleItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.style.transform = "translateX(8px)";

    });

    item.addEventListener("mouseleave", () => {

        item.style.transform = "translateX(0px)";

    });

});


// ---------- Message Animation ----------

const messages = document.querySelectorAll(".msg");

messages.forEach((msg, index) => {

    msg.style.opacity = "0";

    msg.style.transform = "translateX(-30px)";

    setTimeout(() => {

        msg.style.transition = ".8s";

        msg.style.opacity = "1";

        msg.style.transform = "translateX(0)";

    }, index * 300);

});


// ---------- Weather Card Animation ----------

const weather = document.querySelector(".weather");

if (weather) {

    weather.addEventListener("mouseenter", () => {

        weather.style.transform = "scale(1.05)";

        weather.style.transition = ".4s";

    });

    weather.addEventListener("mouseleave", () => {

        weather.style.transform = "scale(1)";

    });

}


// ---------- Dashboard Greeting ----------

const hour = new Date().getHours();

const heading = document.querySelector(".welcome h1");

if (heading) {

    if (hour < 12) {

        heading.innerHTML = "☀ Good Morning, Rosidha!";

    }

    else if (hour < 18) {

        heading.innerHTML = "🌤 Good Afternoon, Rosidha!";

    }

    else {

        heading.innerHTML = "🌙 Good Evening, Rosidha!";

    }

}


// ---------- Auto Update Weather ----------

const weatherTemp = document.querySelector(".weather h1");

if (weatherTemp) {

    setInterval(() => {

        const temps = ["27°C","28°C","29°C","30°C","31°C"];

        const random = Math.floor(Math.random()*temps.length);

        weatherTemp.innerHTML = temps[random];

    },5000);

}


// ---------- Notification ----------

setTimeout(() => {

    alert("🎉 Welcome to BlueTech Pro Dashboard!");

},800);


// ---------- Smooth Scroll ----------

document.documentElement.style.scrollBehavior="smooth";