const themeBtn=document.getElementById("themeBtn");

themeBtn.onclick=()=>{

document.body.classList.toggle("dark");

themeBtn.innerHTML=document.body.classList.contains("dark")
?"☀️":"🌙";

};

document.querySelector("form").addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your project inquiry has been sent successfully.");

});