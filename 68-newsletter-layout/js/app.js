// Read More Button

document.getElementById("readBtn").addEventListener("click",function(){

alert("Opening Latest Articles...");

});

// Subscribe Button

document.getElementById("subscribeBtn").addEventListener("click",function(){

let email=document.getElementById("email").value;

if(email===""){

alert("Please enter your email.");

}
else{

alert("Thank you for subscribing!");

document.getElementById("email").value="";

}

});

// Card Click

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("click",function(){

alert(this.querySelector("h3").innerText);

});

});

console.log("Newsletter Layout Loaded Successfully");