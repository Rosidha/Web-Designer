const buttons=document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("click",function(){

button.style.transform="scale(0.95)";

setTimeout(()=>{

button.style.transform="scale(1)";

},150);

alert(button.innerText + " Button Clicked!");

});

});

console.log("Custom Button Styles Loaded Successfully");