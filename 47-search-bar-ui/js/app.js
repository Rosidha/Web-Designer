const input=document.getElementById("searchInput");

const clearBtn=document.getElementById("clearBtn");

const searchBtn=document.getElementById("searchBtn");

const voiceBtn=document.getElementById("voiceBtn");

const suggestions=document.querySelectorAll(".suggestions p");

// Search Button

searchBtn.addEventListener("click",function(){

if(input.value===""){

alert("Please enter something to search.");

}else{

alert("Searching for: "+input.value);

}

});

// Clear Button

clearBtn.addEventListener("click",function(){

input.value="";

input.focus();

});

// Voice Button

voiceBtn.addEventListener("click",function(){

alert("🎤 Voice Search Feature Coming Soon!");

});

// Click Suggestion

suggestions.forEach(item=>{

item.addEventListener("click",function(){

input.value=this.innerText;

});

});

// Enter Key

input.addEventListener("keypress",function(e){

if(e.key==="Enter"){

searchBtn.click();

}

});

console.log("Search Bar UI Loaded Successfully");