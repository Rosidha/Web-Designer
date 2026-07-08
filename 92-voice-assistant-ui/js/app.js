const micBtn=document.getElementById("micBtn");
const wave=document.querySelector(".wave");
const status=document.getElementById("status");
const history=document.getElementById("historyList");

let listening=false;

micBtn.addEventListener("click",()=>{

listening=!listening;

if(listening){

wave.classList.add("active");
status.textContent="Listening...";

const command=document.createElement("li");
command.textContent="Open my dashboard";
history.prepend(command);

}
else{

wave.classList.remove("active");
status.textContent="Tap the microphone to start listening";

}

});