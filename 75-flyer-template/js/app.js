document.getElementById("joinBtn").addEventListener("click",function(){

alert("Thank you for registering!");

});

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",function(){

this.style.boxShadow="0 10px 20px rgba(0,0,0,.2)";

});

card.addEventListener("mouseleave",function(){

this.style.boxShadow="none";

});

});

console.log("Flyer Template Loaded Successfully");