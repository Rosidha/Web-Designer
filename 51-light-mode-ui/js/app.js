const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click",function(){

alert("☀️ Welcome to BlueTech Light Mode Dashboard!");

});

const actions=document.querySelectorAll(".action");

actions.forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText + " clicked!");

});

});

console.log("Light Mode UI Loaded Successfully");