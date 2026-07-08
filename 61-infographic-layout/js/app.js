const btn = document.getElementById("btn");

btn.addEventListener("click", function(){

alert("📄 Report Download Started!");

});

const cards = document.querySelectorAll(".stat-card");

cards.forEach(card=>{

card.addEventListener("click",function(){

alert(this.querySelector("p").innerText);

});

});

const timeline = document.querySelectorAll(".content");

timeline.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.background="#dbeafe";

});

item.addEventListener("mouseleave",()=>{

item.style.background="white";

});

});

console.log("Infographic Layout Loaded Successfully");