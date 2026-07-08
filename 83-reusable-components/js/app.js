const modal=document.getElementById("modal");

document.getElementById("openModal").onclick=function(){

modal.style.display="flex";

}

document.getElementById("closeModal").onclick=function(){

modal.style.display="none";

}

const buttons=document.querySelectorAll("button");

buttons.forEach(button=>{

button.addEventListener("click",function(){

console.log(this.innerText);

});

});