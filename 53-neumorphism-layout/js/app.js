const followBtn = document.getElementById("followBtn");

followBtn.addEventListener("click",function(){

if(followBtn.innerText==="Follow"){

followBtn.innerText="Following";

followBtn.style.color="#2563eb";

}else{

followBtn.innerText="Follow";

followBtn.style.color="#000";

}

});

const buttons=document.querySelectorAll(".action");

buttons.forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText + " button clicked!");

});

});

console.log("Neumorphism Layout Loaded Successfully");