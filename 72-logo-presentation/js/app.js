const button = document.getElementById("downloadBtn");

button.addEventListener("click",function(){

alert("Logo download started!");

});

const logo = document.querySelector(".logo");

logo.addEventListener("mouseenter",function(){

logo.style.transform="rotate(10deg) scale(1.05)";
logo.style.transition=".3s";

});

logo.addEventListener("mouseleave",function(){

logo.style.transform="rotate(0deg) scale(1)";

});

console.log("Logo Presentation Loaded Successfully");