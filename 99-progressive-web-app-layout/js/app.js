const status = document.getElementById("status");

function updateStatus(){

if(navigator.onLine){

status.textContent="🟢 Online";
status.className="online";

}
else{

status.textContent="🟡 Offline";
status.className="offline";

}

}

window.addEventListener("online",updateStatus);
window.addEventListener("offline",updateStatus);

updateStatus();

document.getElementById("installBtn").addEventListener("click",()=>{

alert("PWA Installation Started (Demo)");

});

document.querySelectorAll(".action").forEach(action=>{

action.addEventListener("click",()=>{

alert(action.innerText.trim());

});

});