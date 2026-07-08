function updateClock(){

const now=new Date();

document.getElementById("time").textContent=
now.toLocaleTimeString([],{
hour:"2-digit",
minute:"2-digit"
});

document.getElementById("date").textContent=
now.toDateString();

}

updateClock();

setInterval(updateClock,1000);

document.querySelectorAll(".apps button").forEach(button=>{

button.addEventListener("click",()=>{

alert(button.innerText+" App Opened");

});

});