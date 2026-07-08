const buttons = document.querySelectorAll(".copy");

buttons.forEach(button=>{

button.addEventListener("click",function(){

const color = this.dataset.color;

navigator.clipboard.writeText(color);

this.innerHTML="Copied!";

setTimeout(()=>{

this.innerHTML="Copy";

},1500);

});

});

console.log("Color Palette System Loaded");