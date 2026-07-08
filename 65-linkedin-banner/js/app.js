document.getElementById("connectBtn").addEventListener("click",function(){

alert("Connection Request Sent!");

});

document.getElementById("portfolioBtn").addEventListener("click",function(){

alert("Opening Portfolio...");

});

const banner=document.querySelector(".banner");

banner.addEventListener("mouseenter",()=>{

banner.style.transform="scale(1.02)";
banner.style.transition=".3s";

});

banner.addEventListener("mouseleave",()=>{

banner.style.transform="scale(1)";

});

console.log("LinkedIn Banner Loaded Successfully");