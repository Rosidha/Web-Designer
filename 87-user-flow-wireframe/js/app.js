const screens=document.querySelectorAll(".screen");

screens.forEach(screen=>{

screen.addEventListener("click",function(){

screen.style.background="#dbeafe";

setTimeout(()=>{

screen.style.background="white";

},300);

});

});

console.log("User Flow Wireframe Loaded");