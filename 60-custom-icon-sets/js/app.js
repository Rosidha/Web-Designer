const search = document.getElementById("search");

const cards = document.querySelectorAll(".card");

// Search Function

search.addEventListener("keyup", function(){

let value = search.value.toLowerCase();

cards.forEach(card=>{

let text = card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

// Card Click

cards.forEach(card=>{

card.addEventListener("click",function(){

alert(this.querySelector("h3").innerText + " Icon Selected!");

});

});

console.log("Custom Icon Sets Loaded Successfully");