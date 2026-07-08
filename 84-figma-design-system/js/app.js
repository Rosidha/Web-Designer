const likes=document.querySelectorAll(".like");

likes.forEach(button=>{

button.addEventListener("click",function(){

if(this.innerHTML=="❤️ Like"){

this.innerHTML="💖 Liked";

this.style.background="#22c55e";

}else{

this.innerHTML="❤️ Like";

this.style.background="#ef4444";

}

});

});

console.log("Figma Design Showcase Loaded");