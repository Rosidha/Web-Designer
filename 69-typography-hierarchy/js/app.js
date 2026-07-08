// Learn More Button

document.getElementById("learnBtn").addEventListener("click",function(){

alert("Typography improves readability and creates a better user experience.");

});

// Highlight Headings

const headings=document.querySelectorAll("h2,h3,h4,h5,h6");

headings.forEach(item=>{

item.addEventListener("mouseenter",function(){

this.style.color="#0f172a";

});

item.addEventListener("mouseleave",function(){

this.style.color="";

});

});

console.log("Typography Hierarchy Loaded Successfully");