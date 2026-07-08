const pages=document.querySelectorAll(".page");

const prev=document.getElementById("prev");

const next=document.getElementById("next");

let current=0;

// Active Page

function updatePage(){

pages.forEach(page=>page.classList.remove("active"));

pages[current].classList.add("active");

}

pages.forEach((page,index)=>{

page.addEventListener("click",()=>{

current=index;

updatePage();

});

});

// Previous Button

prev.addEventListener("click",()=>{

if(current>0){

current--;

updatePage();

}

});

// Next Button

next.addEventListener("click",()=>{

if(current<pages.length-1){

current++;

updatePage();

}

});

console.log("Pagination Loaded Successfully");