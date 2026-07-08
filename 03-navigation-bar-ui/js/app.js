document.getElementById("loginBtn").addEventListener("click",function(){

alert("Welcome to BlueTech!");

});

const links=document.querySelectorAll("nav a");

links.forEach(link=>{

link.addEventListener("click",function(){

links.forEach(item=>item.classList.remove("active"));

this.classList.add("active");

});

});