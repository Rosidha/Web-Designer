const buttons=document.querySelectorAll("button");

let count=0;

buttons.forEach(button=>{

button.addEventListener("click",function(){

count++;

alert("🛒 Product Added Successfully!");

});

});

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";
card.style.transition=".3s";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

console.log("Task 24 Product Card Loaded");