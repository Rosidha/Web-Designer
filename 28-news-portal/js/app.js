// Scroll to Latest News

document.getElementById("newsBtn").addEventListener("click",function(){

document.getElementById("latest").scrollIntoView({

behavior:"smooth"

});

});

// Read More Buttons

const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("📰 Full news article will be available soon!");

});

});

// Welcome Message

console.log("BlueTech News Portal Loaded Successfully");