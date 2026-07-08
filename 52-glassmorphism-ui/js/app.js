const password=document.getElementById("password");

const toggle=document.getElementById("toggle");

// Show / Hide Password

toggle.addEventListener("click",function(){

if(password.type==="password"){

password.type="text";

toggle.innerHTML="🙈";

}

else{

password.type="password";

toggle.innerHTML="👁️";

}

});

// Login Button

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("🎉 Login Successful!");

});

console.log("Glassmorphism UI Loaded");