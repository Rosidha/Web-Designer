// Appointment Button

document.getElementById("appointmentBtn").addEventListener("click",function(){

alert("🏥 Appointment Booked Successfully!");

});

// Doctor Profile Button

document.querySelector(".doctor-card button").addEventListener("click",function(){

alert("Doctor Profile Coming Soon!");

});

// Service Cards Hover Effect

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.background="#dbeafe";

});

card.addEventListener("mouseleave",()=>{

card.style.background="white";

});

});

console.log("BlueCare Hospital Website Loaded Successfully");