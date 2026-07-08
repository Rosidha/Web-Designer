const image = document.querySelector(".profile img");

image.addEventListener("mouseover",function(){

image.style.transform="scale(1.08)";
image.style.transition=".3s";

});

image.addEventListener("mouseout",function(){

image.style.transform="scale(1)";

});

document.querySelector(".qr").addEventListener("click",function(){

alert("QR Code Scanned");

});

console.log("Professional ID Card Loaded");