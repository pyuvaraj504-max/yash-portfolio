// Portfolio website JavaScript

document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Yash Ghadi's Portfolio!");

    const resumeButtons = document.querySelectorAll(
        '#resume .btn, .hero .btn'
    );

    resumeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            console.log("Resume option selected");
        });
    });
});
