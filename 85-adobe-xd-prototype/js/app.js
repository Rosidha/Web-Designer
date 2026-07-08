document.getElementById("previewBtn").addEventListener("click",function(){

alert("Opening Prototype Preview...");

});

const boxes=document.querySelectorAll(".box");

boxes.forEach(box=>{

box.addEventListener("mouseenter",function(){

this.style.transform="translateY(-8px)";
this.style.transition=".3s";

});

box.addEventListener("mouseleave",function(){

this.style.transform="translateY(0)";

});

});

console.log("Adobe XD Prototype Showcase Loaded");