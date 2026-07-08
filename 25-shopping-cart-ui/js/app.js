// BlueTech Shopping Cart

const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");
const removeBtns = document.querySelectorAll(".remove");

const subtotal = document.getElementById("subtotal");
const total = document.getElementById("total");

const couponInput = document.getElementById("coupon");
const applyCoupon = document.getElementById("applyCoupon");
const checkout = document.getElementById("checkout");

let prices = [900,700];
let quantity = [1,1];

let discount = 0;

// Update Total

function updateTotal(){

let sum = 0;

for(let i=0;i<prices.length;i++){

sum += prices[i] * quantity[i];

}

subtotal.innerHTML = sum;

let finalTotal = sum - discount;

if(finalTotal < 0){

finalTotal = 0;

}

total.innerHTML = finalTotal;

}

// Increase Quantity

plusBtns.forEach((btn,index)=>{

btn.addEventListener("click",function(){

quantity[index]++;

btn.previousElementSibling.innerHTML = quantity[index];

updateTotal();

});

});

// Decrease Quantity

minusBtns.forEach((btn,index)=>{

btn.addEventListener("click",function(){

if(quantity[index] > 1){

quantity[index]--;

btn.nextElementSibling.innerHTML = quantity[index];

updateTotal();

}

});

});

// Remove Product

removeBtns.forEach((btn,index)=>{

btn.addEventListener("click",function(){

const item = btn.parentElement;

item.remove();

discount = 0;

prices[index] = 0;

quantity[index] = 0;

updateTotal();

alert("Product Removed!");

});

});

// Coupon

applyCoupon.addEventListener("click",function(){

let code = couponInput.value.trim().toUpperCase();

let currentTotal = Number(subtotal.innerHTML);

if(code === "SAVE10"){

discount = currentTotal * 0.10;

updateTotal();

alert("🎉 Coupon Applied Successfully!");

}
else{

discount = 0;

updateTotal();

alert("Invalid Coupon Code!");

}

});

// Checkout

checkout.addEventListener("click",function(){

alert("✅ Order Placed Successfully!\n\nThank you for shopping with BlueTech.");

});

// Initial Total

updateTotal();

// Console

console.log("BlueTech Shopping Cart Loaded");