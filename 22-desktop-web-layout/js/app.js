// Welcome Message

window.onload=function(){

console.log("BlueTech Desktop Layout Loaded");

};

// Buttons

document.querySelector(".primary").addEventListener("click",function(){

alert("Welcome to BlueTech Desktop Layout!");

});

document.querySelector(".secondary").addEventListener("click",function(){

document.querySelector(".features").scrollIntoView({

behavior:"smooth"

});

});

// Feature Card Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

// Counter Hover Effect

const boxes=document.querySelectorAll(".box");

boxes.forEach(box=>{

box.addEventListener("mouseenter",()=>{

box.style.boxShadow="0 20px 40px rgba(37,99,235,.3)";

});

box.addEventListener("mouseleave",()=>{

box.style.boxShadow="0 10px 20px rgba(0,0,0,.08)";

});

});