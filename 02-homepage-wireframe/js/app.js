document.querySelector("button").addEventListener("click",function(){

alert("BlueTech Homepage Wireframe");

});

const boxes=document.querySelectorAll(".box");

boxes.forEach(box=>{

box.addEventListener("mouseenter",function(){

box.style.boxShadow="0 10px 30px rgba(13,110,253,.3)";

});

box.addEventListener("mouseleave",function(){

box.style.boxShadow="none";

});

});