const splash = document.querySelector(".splash");
const welcome = document.querySelector(".welcome");

setTimeout(function(){

splash.style.opacity = "0";

setTimeout(function(){

splash.style.display = "none";

welcome.style.opacity = "1";

},600);

},3000);

document.querySelector("button").addEventListener("click",function(){

alert("Welcome to QuickTask!");

});