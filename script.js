
// Get HTML elements

const themeToggle = document.getElementById("themeToggle");

const startButton = document.getElementById("startButton");

const message = document.getElementById("message");

const year = document.getElementById("year");


// Display current year

year.textContent = new Date().getFullYear();


// Restore saved theme

const savedTheme = localStorage.getItem("app-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}


// Toggle dark mode

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem(
        "app-theme",
        isDark ? "dark" : "light"
    );

});


// Get Started button

startButton.addEventListener("click", function () {

    message.textContent =
        "Welcome! Your application is working successfully.";

});


// Console confirmation

console.log("Application loaded successfully!");
