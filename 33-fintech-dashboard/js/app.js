// Refresh Dashboard

document.getElementById("refresh").addEventListener("click",function(){

alert("📊 Dashboard Updated Successfully!");

});

// Dashboard Cards Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

console.log("BluePay FinTech Dashboard Loaded");