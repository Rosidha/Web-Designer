const subscribeBtn = document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", function(){

alert("🎉 Thank you for subscribing!");

});

const playBtn = document.querySelector(".play-btn");

playBtn.addEventListener("click", function(){

alert("▶ Playing Video Preview...");

});

const thumbnail = document.querySelector(".thumbnail");

thumbnail.addEventListener("mouseenter", function(){

thumbnail.style.transform = "scale(1.02)";
thumbnail.style.transition = ".3s";

});

thumbnail.addEventListener("mouseleave", function(){

thumbnail.style.transform = "scale(1)";

});

console.log("YouTube Thumbnail Loaded Successfully");