// Hire Button

document.querySelector(".left button").addEventListener("click",function(){

alert("Thank you for your interest!");

});

// Social Buttons

const buttons=document.querySelectorAll(".social button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText);

});

});

// Profile Image Hover

const image=document.querySelector(".left img");

image.addEventListener("mouseover",()=>{

image.style.transform="scale(1.08)";
image.style.transition=".3s";

});

image.addEventListener("mouseout",()=>{

image.style.transform="scale(1)";

});

console.log("Business Card Version 2 Loaded");