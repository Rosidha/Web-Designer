const light=document.getElementById("light");
const lightStatus=document.getElementById("lightStatus");

light.addEventListener("change",()=>{

lightStatus.textContent=light.checked?"ON":"OFF";

});

const doorBtn=document.getElementById("doorBtn");
const doorStatus=document.getElementById("doorStatus");

doorBtn.addEventListener("click",()=>{

if(doorStatus.textContent==="Locked"){

doorStatus.textContent="Unlocked";
doorBtn.textContent="Lock";

}
else{

doorStatus.textContent="Locked";
doorBtn.textContent="Unlock";

}

});

document.getElementById("cameraBtn").addEventListener("click",()=>{

alert("Opening Security Camera...");

});