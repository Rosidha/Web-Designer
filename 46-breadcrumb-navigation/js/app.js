const button = document.getElementById("learnBtn");

button.addEventListener("click",function(){

alert("Welcome to Breadcrumb Navigation!");

});

// Highlight Active Breadcrumb

const links=document.querySelectorAll(".breadcrumb a");

links.forEach(link=>{

link.addEventListener("click",function(){

links.forEach(item=>{

item.style.color="#2563eb";

});

this.style.color="#f97316";

});

});

console.log("Breadcrumb Navigation Loaded Successfully");