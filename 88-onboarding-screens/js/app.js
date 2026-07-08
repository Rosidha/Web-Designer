const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index){

slides.forEach(slide=>slide.classList.remove("active"));
dots.forEach(dot=>dot.classList.remove("active"));

slides[index].classList.add("active");
dots[index].classList.add("active");

}

document.getElementById("next").onclick=function(){

if(current<slides.length-1){
current++;
showSlide(current);
}else{
alert("Welcome to the App!");
}

}

document.getElementById("prev").onclick=function(){

if(current>0){
current--;
showSlide(current);
}

}

document.getElementById("skip").onclick=function(){

current=slides.length-1;
showSlide(current);

}