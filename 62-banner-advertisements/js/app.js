// Countdown Timer

let time = 60;

const countdown = document.getElementById("countdown");

const timer = setInterval(() => {

time--;

countdown.innerHTML = time;

if(time <= 0){

clearInterval(timer);

countdown.innerHTML = "Expired";

}

},1000);


// Offer Slider

const titles = [

"Mega Summer Sale",

"Big Fashion Festival",

"Electronics Week",

"Weekend Super Deals"

];

const subtitles = [

"Buy your favorite products with huge discounts.",

"Flat 50% OFF on all fashion products.",

"Best gadgets at unbelievable prices.",

"Limited-time offers on top brands."

];

let index = 0;

setInterval(()=>{

index++;

if(index >= titles.length){

index = 0;

}

document.getElementById("title").innerHTML = titles[index];

document.getElementById("subtitle").innerHTML = subtitles[index];

},4000);


// Button Click

document.getElementById("shopBtn").addEventListener("click",function(){

alert("🎉 Redirecting to Shop!");

});

console.log("Banner Advertisement Loaded Successfully");