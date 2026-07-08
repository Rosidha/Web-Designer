// Buttons

const buttons=document.querySelectorAll("button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText+" clicked");

});

});

// Profile Image Hover

const image=document.querySelector(".profile-card img");

image.addEventListener("mouseover",function(){

image.style.transform="scale(1.08)";
image.style.transition=".3s";

});

image.addEventListener("mouseout",function(){

image.style.transform="scale(1)";

});

console.log("UI Kit Loaded Successfully");