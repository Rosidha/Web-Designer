const form=document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let message=document.getElementById("message").value;

if(name===""||email===""||message===""){

alert("Please fill all required fields.");

return;

}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

alert("Enter a valid email address.");

return;

}

alert("🎉 Thank you "+name+"!\n\nYour message has been sent successfully.");

form.reset();

});