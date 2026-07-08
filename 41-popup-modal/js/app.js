const modal=document.getElementById("modal");

const openBtn=document.getElementById("openBtn");

const closeBtn=document.getElementById("closeBtn");

const continueBtn=document.getElementById("continueBtn");

// Open Popup

openBtn.addEventListener("click",function(){

modal.style.display="flex";

});

// Close Button

closeBtn.addEventListener("click",function(){

modal.style.display="none";

});

// Continue Button

continueBtn.addEventListener("click",function(){

alert("Welcome to BlueTech 🚀");

modal.style.display="none";

});

// Click Outside Popup

window.addEventListener("click",function(e){

if(e.target==modal){

modal.style.display="none";

}

});

console.log("Popup Modal Loaded Successfully");