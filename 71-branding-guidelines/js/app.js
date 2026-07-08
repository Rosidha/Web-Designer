document.querySelector(".primary").addEventListener("click",function(){

alert("Primary Button Clicked");

});

document.querySelector(".secondary").addEventListener("click",function(){

alert("Secondary Button Clicked");

});

const colors=document.querySelectorAll(".color");

colors.forEach(color=>{

color.addEventListener("click",function(){

alert(this.innerText);

});

});

console.log("Branding Guidelines Loaded Successfully");