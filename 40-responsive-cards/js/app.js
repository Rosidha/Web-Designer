const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("Thank you for your interest! More details coming soon.");

});

});

// Card Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow="0 20px 35px rgba(37,99,235,.3)";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow="0 10px 25px rgba(0,0,0,.15)";

});

});

console.log("Responsive Cards Loaded Successfully");