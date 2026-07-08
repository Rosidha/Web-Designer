// Explore Rooms

document.getElementById("explore").addEventListener("click",function(){

document.querySelector(".rooms").scrollIntoView({

behavior:"smooth"

});

});

// Check Availability

document.getElementById("check").addEventListener("click",function(){

alert("🏨 Rooms are available for your selected dates!");

});

// Book Buttons

const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert("✅ Room Booked Successfully!");

});

});

console.log("BlueStay Hotel Loaded");