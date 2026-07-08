const input = document.getElementById("message");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");

function currentTime(){
return new Date().toLocaleTimeString([],{
hour:"2-digit",
minute:"2-digit"
});
}

sendBtn.addEventListener("click",sendMessage);

input.addEventListener("keypress",function(e){
if(e.key==="Enter"){
sendMessage();
}
});

function sendMessage(){

const text=input.value.trim();

if(text==="") return;

chatBox.innerHTML += `
<div class="message user">
${text}
<span class="time">${currentTime()}</span>
</div>
`;

input.value="";

setTimeout(()=>{

chatBox.innerHTML += `
<div class="message bot">
Thanks! I received your message 😊
<span class="time">${currentTime()}</span>
</div>
`;

chatBox.scrollTop=chatBox.scrollHeight;

},800);

chatBox.scrollTop=chatBox.scrollHeight;

}