const sendBtn=document.getElementById("sendBtn");

const input=document.getElementById("message");

const messages=document.getElementById("messages");

sendBtn.addEventListener("click",sendMessage);

input.addEventListener("keypress",function(e){

if(e.key==="Enter"){

sendMessage();

}

});

function sendMessage(){

const text=input.value.trim();

if(text==="") return;

const msg=document.createElement("div");

msg.className="sent";

msg.textContent=text;

messages.appendChild(msg);

messages.scrollTop=messages.scrollHeight;

input.value="";

setTimeout(function(){

const reply=document.createElement("div");

reply.className="received";

reply.textContent="😊 Thanks for your message!";

messages.appendChild(reply);

messages.scrollTop=messages.scrollHeight;

},1000);

}

console.log("BlueChat Loaded Successfully");