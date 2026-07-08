const loader = document.getElementById("loader");

const content = document.getElementById("content");

const progress = document.getElementById("progress");

const percent = document.getElementById("percent");

let value = 0;

let loading = setInterval(function(){

value++;

progress.style.width = value + "%";

percent.innerHTML = value + "%";

if(value >= 100){

clearInterval(loading);

loader.style.display = "none";

content.style.display = "block";

}

},40);

// Explore Button

document.querySelector(".content button").addEventListener("click",function(){

alert("Welcome to BlueTech Projects 🚀");

});

console.log("Loading Animation Ready");