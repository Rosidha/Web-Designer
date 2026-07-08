document.getElementById("applyBtn").addEventListener("click",function(){

alert("Application Submitted Successfully!");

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

console.log("Educational Brochure Loaded Successfully");