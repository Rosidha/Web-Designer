document.getElementById("quoteBtn").addEventListener("click",function(){

alert("Thank you for choosing BlueTech!");

});

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",function(){

card.style.boxShadow="0 20px 40px rgba(37,99,235,.3)";

});

card.addEventListener("mouseleave",function(){

card.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

});

});