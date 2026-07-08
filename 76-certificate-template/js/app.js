document.getElementById("downloadBtn").addEventListener("click",function(){

alert("Certificate Download Started!");

});

const seal=document.querySelector(".seal");

seal.addEventListener("mouseenter",function(){

seal.style.transform="rotate(15deg) scale(1.1)";
seal.style.transition=".3s";

});

seal.addEventListener("mouseleave",function(){

seal.style.transform="rotate(0deg) scale(1)";

});

console.log("Certificate Template Loaded Successfully");