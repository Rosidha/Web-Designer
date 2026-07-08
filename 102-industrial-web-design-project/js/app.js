const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your inquiry has been submitted.");

});

const menuBtn=document.getElementById("menuBtn");
const navMenu=document.querySelector("nav ul");

menuBtn.addEventListener("click",()=>{

if(navMenu.style.display==="flex"){

navMenu.style.display="none";

}else{

navMenu.style.display="flex";
navMenu.style.flexDirection="column";
navMenu.style.position="absolute";
navMenu.style.top="70px";
navMenu.style.right="20px";
navMenu.style.background="#1e293b";
navMenu.style.padding="20px";
navMenu.style.borderRadius="10px";

}

});