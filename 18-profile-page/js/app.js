const btn=document.getElementById("followBtn");

btn.addEventListener("click",function(){

if(btn.innerHTML==="Follow"){

btn.innerHTML="Following ✓";

btn.style.background="#16a34a";

alert("Thanks for following!");

}

else{

btn.innerHTML="Follow";

btn.style.background="#2563eb";

}

});

// Skills Animation

const skills=document.querySelectorAll(".skills span");

skills.forEach(skill=>{

skill.addEventListener("mouseenter",()=>{

skill.style.transform="scale(1.1)";

});

skill.addEventListener("mouseleave",()=>{

skill.style.transform="scale(1)";

});

});

// Profile Image Animation

const img=document.querySelector(".profile-card img");

img.addEventListener("mouseenter",()=>{

img.style.transform="rotate(5deg) scale(1.05)";
img.style.transition=".4s";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="rotate(0deg) scale(1)";

});