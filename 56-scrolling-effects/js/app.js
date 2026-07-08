// Fade In Animation

const hiddenElements=document.querySelectorAll(".hidden");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hiddenElements.forEach(el=>observer.observe(el));

// Back To Top Button

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.addEventListener("click",function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// Contact Button

document.querySelector("#contact button").addEventListener("click",function(){

alert("Thank you for contacting BlueTech!");

});

console.log("Scrolling Effects Loaded Successfully");