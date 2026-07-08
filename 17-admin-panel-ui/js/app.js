// Sidebar Active Menu

const menu=document.querySelectorAll(".sidebar li");

menu.forEach(item=>{

item.addEventListener("click",()=>{

menu.forEach(i=>i.classList.remove("active"));

item.classList.add("active");

});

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

// Welcome Message

window.onload=function(){

console.log("Welcome to BlueTech Admin Panel");

};