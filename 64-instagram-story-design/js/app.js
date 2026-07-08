const stories = document.querySelectorAll(".story");

const storyImage = document.getElementById("storyImage");

const storyName = document.getElementById("storyName");

stories.forEach(story=>{

story.addEventListener("click",()=>{

storyImage.src = story.dataset.img;

storyName.textContent = story.dataset.name;

});

});

console.log("Instagram Story Design Loaded");