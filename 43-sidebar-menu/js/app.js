const sidebar=document.getElementById("sidebar");

const menuBtn=document.getElementById("menuBtn");

const learnBtn=document.getElementById("learnBtn");

menuBtn.addEventListener("click",function(){

if(window.innerWidth<=768){

sidebar.classList.toggle("show");

}else{

sidebar.classList.toggle("active");

}

});

learnBtn.addEventListener("click",function(){

alert("Welcome to BlueTech Sidebar UI!");

});

// Menu Click Effect

const items=document.querySelectorAll(".sidebar ul li");

items.forEach(item=>{

item.addEventListener("click",function(){

items.forEach(i=>i.style.background="rgba(255,255,255,.1)");

this.style.background="white";
this.style.color="#2563eb";

});

});

console.log("Sidebar Menu Loaded Successfully");