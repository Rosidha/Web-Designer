const body = document.body;

let fontSize = 16;

document.getElementById("increaseFont").onclick = () => {
fontSize += 2;
body.style.fontSize = fontSize + "px";
};

document.getElementById("decreaseFont").onclick = () => {
if(fontSize > 12){
fontSize -= 2;
body.style.fontSize = fontSize + "px";
}
};

document.getElementById("contrastBtn").onclick = () => {
body.classList.toggle("high-contrast");
};