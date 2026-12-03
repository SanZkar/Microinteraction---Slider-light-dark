
const toggle = document.querySelector("#toggle");
const label = document.querySelector("#status");
const greeting = document.querySelector("#greeting");
const description = document.querySelector("#description");
const message = document.querySelector("#message");
const content = document.querySelector(".content");

toggle.addEventListener("click", function () {

    content.classList.remove("animate");

    // restart animation
    content.offsetWidth;

    content.classList.add("animate");

    if (toggle.checked) {

        // enable dark mode
        document.body.classList.add("dark-mode");

        label.textContent = "DARK MODE";
        greeting.textContent = "Good Evening!";
        description.textContent = "Welcome to the dark side.";
        message.textContent = "You are currently using Dark Mode.";

    } else {

        // enable light mode
        document.body.classList.remove("dark-mode");

        label.textContent = "LIGHT MODE";
        greeting.textContent = "Good Morning!";
        description.textContent = "Welcome to your website.";
        message.textContent = "You are currently using Light Mode.";

    }

});
