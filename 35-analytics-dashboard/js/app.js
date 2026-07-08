// Refresh Dashboard

document.getElementById("refresh").addEventListener("click",function(){

alert("📊 Analytics Updated Successfully!");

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

// Progress Animation

window.onload=function(){

document.querySelector(".fill1").style.width="90%";
document.querySelector(".fill2").style.width="75%";
document.querySelector(".fill3").style.width="95%";

};

console.log("Blue Analytics Dashboard Loaded");