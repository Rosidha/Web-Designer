const theme=document.getElementById("theme");

theme.addEventListener("change",function(){

document.body.classList.toggle("dark");

});

document.querySelector(".save-btn").addEventListener("click",function(){

alert("✅ Settings Saved Successfully!");

});

document.getElementById("changePhoto").addEventListener("click",function(){

alert("📷 Upload New Profile Photo");

});

const inputs=document.querySelectorAll("input[type=text],input[type=email],input[type=password]");

inputs.forEach(input=>{

input.addEventListener("focus",function(){

this.style.boxShadow="0 0 10px #2563eb";

});

input.addEventListener("blur",function(){

this.style.boxShadow="none";

});

});