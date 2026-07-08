document.addEventListener("DOMContentLoaded", function () {

    const explore = document.querySelector(".primary");
    const learn = document.querySelector(".secondary");

    if (explore) {
        explore.addEventListener("click", function () {
            alert("Welcome to BlueTech!");
        });
    }

    if (learn) {
        learn.addEventListener("click", function () {
            document.querySelector(".features").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

});