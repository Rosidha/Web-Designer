const orderBtn = document.getElementById("placeOrder");

orderBtn.addEventListener("click",function(){

const inputs = document.querySelectorAll("input");

let filled = true;

inputs.forEach(input=>{

if(input.value===""){

filled = false;

}

});

if(filled){

alert("✅ Order Placed Successfully!\n\nThank you for shopping with BlueTech.");

}
else{

alert("⚠ Please fill all the details.");

}

});