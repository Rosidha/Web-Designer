const applyBtn = document.getElementById("applyBtn");

applyBtn.addEventListener("click",function(){

alert("Application Submitted Successfully!");

});

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",function(){

this.style.transform="translateY(-8px)";
this.style.transition=".3s";

});

card.addEventListener("mouseleave",function(){

this.style.transform="translateY(0)";

});

});

console.log("Internship Poster Loaded Successfully");