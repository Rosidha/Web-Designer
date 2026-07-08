// Logout Button

document.getElementById("logout").addEventListener("click",function(){

alert("Logged Out Successfully!");

});

// Load Customers Button

document.getElementById("loadData").addEventListener("click",function(){

alert("New Customer Data Loaded!");

});

// Card Hover Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",function(){

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",function(){

card.style.transform="scale(1)";

});

});

console.log("BlueCRM Dashboard Loaded");