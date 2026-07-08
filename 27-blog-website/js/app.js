// Read Articles Button

document.getElementById("readBtn").addEventListener("click",function(){

document.querySelector(".blogs").scrollIntoView({

behavior:"smooth"

});

});

// Read More Buttons

const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("📖 Blog article will open soon!");

});

});

// Welcome Message

console.log("BlueTech Blog Loaded Successfully");