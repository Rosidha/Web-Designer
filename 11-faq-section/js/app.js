const faq=document.querySelectorAll(".faq-box");

faq.forEach(item=>{

item.querySelector(".question").addEventListener("click",()=>{

faq.forEach(box=>{

if(box!==item){

box.classList.remove("active");

}

});

item.classList.toggle("active");

});

});

document.getElementById("contactBtn").addEventListener("click",()=>{

alert("📧 Our Support Team will contact you shortly!");

});