// Explore Button

const btn=document.querySelector("button");

btn.addEventListener("click",function(){

alert("Welcome to BlueTech Tablet Responsive Design!");

});

// Card Hover Effect

const cards=document.querySelectorAll(".service");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

// Smooth Scroll

document.documentElement.style.scrollBehavior="smooth";

// Console Message

console.log("BlueTech Tablet Responsive Design Loaded");