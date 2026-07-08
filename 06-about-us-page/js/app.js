document.getElementById("contactBtn").onclick=function(){

alert("Thank you for visiting BlueTech!");

}

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseover",()=>{

card.style.background="#2563eb";
card.style.color="white";

});

card.addEventListener("mouseout",()=>{

card.style.background="#eef6ff";
card.style.color="black";

});

});