const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mouseenter", function(){

console.log("Hovering on " + this.querySelector("h2").innerText);

});

card.addEventListener("click", function(){

alert(this.querySelector("h2").innerText + " Selected!");

});

});

console.log("Hover Animations Loaded Successfully");