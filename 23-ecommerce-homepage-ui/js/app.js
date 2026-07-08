// Shop Now Button

document.getElementById("shopBtn").addEventListener("click",function(){

document.querySelector(".products").scrollIntoView({

behavior:"smooth"

});

});

// Add to Cart

const buttons=document.querySelectorAll(".card button");

let cart=0;

buttons.forEach(button=>{

button.addEventListener("click",function(){

cart++;

document.querySelector(".cart").innerHTML="🛒 Cart ("+cart+")";

alert("Product Added to Cart!");

});

});

// Card Hover

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

console.log("BlueTech Shop Loaded Successfully");