// Order Button

document.getElementById("orderBtn").addEventListener("click",function(){

document.querySelector(".menu").scrollIntoView({

behavior:"smooth"

});

});

// Add to Cart Buttons

const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("🍔 Item Added to Cart!");

});

});

// Login Button

document.querySelector(".login").addEventListener("click",function(){

alert("Login Page Coming Soon!");

});

console.log("BlueFood Delivery Loaded Successfully");