const buttons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

buttons.forEach(button => {

button.addEventListener("click", () => {

buttons.forEach(btn => btn.classList.remove("active"));
button.classList.add("active");

pages.forEach(page => page.classList.remove("active-page"));

document
.getElementById(button.dataset.page)
.classList.add("active-page");

});

});

console.log("Clickable Prototype Loaded");