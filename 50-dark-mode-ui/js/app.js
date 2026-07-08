const theme=document.getElementById("theme");

theme.addEventListener("change",function(){

document.body.classList.toggle("dark");

});

// Buttons

const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("Welcome to BlueTech Dashboard!");

});

});

console.log("Dark Mode UI Loaded");