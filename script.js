


let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});




let likeBtn = document.getElementById("likeBtn");

likeBtn.addEventListener("click", function () {

    if (likeBtn.innerHTML === "♡") {
        likeBtn.innerHTML = "♥";
        likeBtn.style.color = "red";
    } else {
        likeBtn.innerHTML = "♡";
        likeBtn.style.color = "#5552b8";
    }

});




let workContainer = document.getElementById("worksContainer");
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", function () {
    workContainer.scrollBy({
        left: workContainer.clientWidth,
        behavior: "smooth"
    });
});

prevBtn.addEventListener("click", function () {
    workContainer.scrollBy({
        left: -workContainer.clientWidth,
        behavior: "smooth"
    });
});




let contactForm = document.getElementById("contactForm");
let formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        formMessage.innerHTML = "Please fill all the fields.";
    } else {
        formMessage.innerHTML = "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    }

});
