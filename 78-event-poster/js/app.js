document.getElementById("registerBtn").addEventListener("click",function(){

alert("Registration Successful!");

});

const poster=document.querySelector(".poster");

poster.addEventListener("mouseenter",function(){

poster.style.transform="scale(1.02)";
poster.style.transition=".3s";

});

poster.addEventListener("mouseleave",function(){

poster.style.transform="scale(1)";

});

console.log("Event Poster Loaded Successfully");