let likes = 120;

const likeBtn = document.getElementById("likeBtn");

const likeCount = document.getElementById("likes");

likeBtn.addEventListener("click",function(){

likes++;

likeCount.innerHTML = likes;

likeBtn.innerHTML = "💖 Liked";

});

document.getElementById("shareBtn").addEventListener("click",function(){

alert("Post Shared Successfully!");

});

document.getElementById("commentBtn").addEventListener("click",function(){

document.getElementById("commentInput").focus();

});

document.getElementById("postComment").addEventListener("click",function(){

const input = document.getElementById("commentInput");

const text = input.value.trim();

if(text==="") return;

const li = document.createElement("li");

li.innerHTML = text;

document.getElementById("comments").appendChild(li);

input.value="";

});

console.log("Social Media Post Loaded Successfully");