document.getElementById("chatBtn").addEventListener("click",function(){

alert("Launching AI Assistant...");

});

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",function(){

this.style.boxShadow="0 10px 20px rgba(56,189,248,.3)";

});

card.addEventListener("mouseleave",function(){

this.style.boxShadow="none";

});

});

console.log("AI Dashboard Loaded Successfully");