// Like Buttons

const likes=document.querySelectorAll(".like");

likes.forEach(button=>{

button.addEventListener("click",function(){

button.innerHTML="❤️ Liked";

button.style.background="#16a34a";

});

});

// Comment

const comments=document.querySelectorAll(".comment");

comments.forEach(button=>{

button.addEventListener("click",function(){

let text=prompt("Write a comment:");

if(text){

alert("💬 Comment Added!");

}

});

});

// Share

const shares=document.querySelectorAll(".share");

shares.forEach(button=>{

button.addEventListener("click",function(){

alert("🔄 Post Shared Successfully!");

});

});

console.log("BlueSocial Feed Loaded");