const menuBtn=document.getElementById("menuBtn");

const nav=document.getElementById("nav");

menuBtn.addEventListener("click",function(){

nav.classList.toggle("active");

});

// Hero Button

document.querySelector(".hero button").addEventListener("click",function(){

alert("Welcome to BlueTech Dropdown Navigation!");

});

console.log("Dropdown Navigation Loaded");