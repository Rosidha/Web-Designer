const galleryImages=document.querySelectorAll(".card img");

const modal=document.getElementById("modal");

const modalImg=document.getElementById("modalImg");

const close=document.getElementById("close");

galleryImages.forEach(image=>{

image.addEventListener("click",function(){

modal.style.display="flex";

modalImg.src=this.src;

});

});

close.addEventListener("click",function(){

modal.style.display="none";

});

modal.addEventListener("click",function(e){

if(e.target===modal){

modal.style.display="none";

}

});

console.log("Blue Gallery Loaded Successfully");