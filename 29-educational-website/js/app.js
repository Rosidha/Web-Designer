// Explore Courses Button

document.getElementById("courseBtn").addEventListener("click",function(){

document.querySelector(".courses").scrollIntoView({

behavior:"smooth"

});

});

// Enroll Buttons

const enroll=document.querySelectorAll(".card button");

enroll.forEach(button=>{

button.addEventListener("click",function(){

alert("🎓 Successfully Enrolled!");

});

});

// Welcome

console.log("BlueTech Academy Loaded");