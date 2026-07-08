// Mobile Menu

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click",function(){

navbar.classList.toggle("show");

});

// Explore Button

const button=document.querySelector("button");

button.addEventListener("click",function(){

alert("🚀 Welcome to BlueTech Mobile Responsive Layout!");

});

// Card Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

// Page Loaded

window.onload=function(){

console.log("BlueTech Mobile Layout Loaded Successfully.");

};