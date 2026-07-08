const cards = document.querySelectorAll(".icon-card");
let selected = "";

cards.forEach(card=>{

card.querySelector("button").addEventListener("click",function(){

cards.forEach(c=>c.classList.remove("selected"));

card.classList.add("selected");

selected = card.querySelector("h3").innerText;

});

});

document.getElementById("download").addEventListener("click",function(){

if(selected===""){

alert("Please select an app icon.");

}
else{

alert(selected + " downloaded successfully! (Demo)");

}

});