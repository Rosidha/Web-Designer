const toggle=document.getElementById("priceToggle");

const prices=document.querySelectorAll(".price");

toggle.addEventListener("change",()=>{

prices.forEach(price=>{

if(toggle.checked){

price.innerHTML="$"+price.dataset.year;

}

else{

price.innerHTML="$"+price.dataset.month;

}

});

});

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Thank you for choosing BlueTech!");

});

});