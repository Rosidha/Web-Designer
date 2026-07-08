const password=document.getElementById("password");

const confirmPassword=document.getElementById("confirmPassword");

const bar=document.getElementById("strengthBar");

function toggle(inputId,icon){

const input=document.getElementById(inputId);

if(input.type==="password"){

input.type="text";

icon.innerHTML="🙈";

}

else{

input.type="password";

icon.innerHTML="👁️";

}

}

document.getElementById("togglePass").onclick=function(){

toggle("password",this);

}

document.getElementById("toggleConfirm").onclick=function(){

toggle("confirmPassword",this);

}

password.addEventListener("keyup",()=>{

let value=password.value.length;

if(value<5){

bar.style.width="30%";

bar.style.background="red";

}

else if(value<8){

bar.style.width="60%";

bar.style.background="orange";

}

else{

bar.style.width="100%";

bar.style.background="limegreen";

}

});

document.getElementById("signupForm").addEventListener("submit",function(e){

e.preventDefault();

if(password.value!==confirmPassword.value){

alert("Passwords do not match!");

return;

}

alert("🎉 Account Created Successfully!");

this.reset();

bar.style.width="0%";

});