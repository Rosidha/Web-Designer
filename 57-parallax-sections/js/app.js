// Explore Button

document.querySelector(".content button").addEventListener("click",function(){

alert("Welcome to BlueTech!");

});

// Contact Button

document.getElementById("contactBtn").addEventListener("click",function(){

alert("Thank you for contacting BlueTech!");

});

// Card Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.background="#2563eb";
card.style.color="white";

});

card.addEventListener("mouseleave",()=>{

card.style.background="#eef5ff";
card.style.color="black";

});

});

console.log("Parallax Website Loaded Successfully");