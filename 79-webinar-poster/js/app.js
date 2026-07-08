document.getElementById("registerBtn").addEventListener("click",function(){

alert("You have successfully registered!");

});

const speaker=document.querySelector(".speaker img");

speaker.addEventListener("mouseenter",function(){

speaker.style.transform="scale(1.1)";
speaker.style.transition=".3s";

});

speaker.addEventListener("mouseleave",function(){

speaker.style.transform="scale(1)";

});

console.log("Webinar Post Loaded Successfully");