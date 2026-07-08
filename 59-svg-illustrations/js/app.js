const buttons = document.querySelectorAll("button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("Welcome to SVG Illustration Demo!");

});

});

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.background="#2563eb";
card.style.color="white";

});

card.addEventListener("mouseleave",()=>{

card.style.background="white";
card.style.color="#000";

});

});

console.log("SVG Illustration Loaded Successfully");