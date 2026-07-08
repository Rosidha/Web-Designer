const slides = document.querySelectorAll(".slide");

const next = document.getElementById("next");

const prev = document.getElementById("prev");

let current = 0;

function showSlide(index){

slides.forEach(slide=>slide.classList.remove("active"));

slides[index].classList.add("active");

}

// Next Button

next.addEventListener("click",()=>{

current++;

if(current>=slides.length){

current=0;

}

showSlide(current);

});

// Previous Button

prev.addEventListener("click",()=>{

current--;

if(current<0){

current=slides.length-1;

}

showSlide(current);

});

// Auto Slide

setInterval(()=>{

current++;

if(current>=slides.length){

current=0;

}

showSlide(current);

},4000);

// Banner Button Click

document.querySelectorAll(".slide button").forEach(button=>{

button.addEventListener("click",()=>{

alert("Welcome to BlueTech 🚀");

});

});

console.log("Animated Banner Loaded Successfully");