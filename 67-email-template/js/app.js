const button = document.getElementById("btn");

button.addEventListener("click", function(){

alert("Thank you for exploring BlueTech!");

});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("click", function(){

alert(this.querySelector("h3").innerText);

});

});

console.log("Email Template Loaded Successfully");