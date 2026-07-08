const toggle=document.getElementById("togglePassword");

const password=document.getElementById("password");

toggle.onclick=function(){

if(password.type==="password"){

password.type="text";

toggle.innerHTML="🙈";

}

else{

password.type="password";

toggle.innerHTML="👁️";

}

}

document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("email").value;

const pass=password.value;

if(email===""||pass===""){

alert("Please fill all fields.");

return;

}

alert("🎉 Login Successful!\nWelcome to BlueTech.");

this.reset();

password.type="password";

toggle.innerHTML="👁️";

});