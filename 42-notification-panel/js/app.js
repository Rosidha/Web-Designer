const clearBtn=document.getElementById("clearBtn");

const panel=document.getElementById("panel");

const counter=document.getElementById("count");

clearBtn.addEventListener("click",function(){

panel.innerHTML="<h2 style='text-align:center;color:#2563eb;'>🎉 No New Notifications</h2>";

counter.innerHTML="0";

alert("All notifications cleared!");

});

// Notification Animation

const notifications=document.querySelectorAll(".notification");

notifications.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.boxShadow="0 8px 20px rgba(37,99,235,.3)";

});

item.addEventListener("mouseleave",()=>{

item.style.boxShadow="none";

});

});

console.log("Notification Panel Loaded Successfully");