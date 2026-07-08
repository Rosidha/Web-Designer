document.getElementById("reviewBtn").onclick=function(){

alert("Thank you! Your review helps us improve.");

}

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseover",function(){

card.style.background="rgba(255,255,255,.22)";

});

card.addEventListener("mouseout",function(){

card.style.background="rgba(255,255,255,.12)";

});

});