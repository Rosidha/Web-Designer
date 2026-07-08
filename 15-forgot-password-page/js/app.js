const sendOtp=document.getElementById("sendOtp");

const otpSection=document.getElementById("otpSection");

sendOtp.onclick=function(){

const email=document.getElementById("email").value;

if(email===""){

alert("Please enter your email.");

return;

}

alert("OTP Sent Successfully! (Demo OTP: 1234)");

otpSection.style.display="block";

}

document.querySelectorAll(".otp").forEach((box,index,boxes)=>{

box.addEventListener("keyup",function(){

if(this.value.length==1 && index<boxes.length-1){

boxes[index+1].focus();

}

});

});

document.getElementById("resetForm").addEventListener("submit",function(e){

e.preventDefault();

const pass=document.getElementById("newPass").value;

const confirm=document.getElementById("confirmPass").value;

if(pass!==confirm){

alert("Passwords do not match.");

return;

}

alert("🎉 Password Reset Successfully!");

this.reset();

otpSection.style.display="none";

});