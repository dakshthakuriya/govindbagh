// JavaScript Fundamentals (Module 6) & DOM Manipulation (Module 7)

// 1. Select the button and the navigation links container
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

// 2. Add an event listener to handle the click event on mobile
menuBtn.addEventListener("click", function() {
    // 3. Toggle the class 'show-menu' which changes display from none to flex in CSS
    navLinks.classList.toggle("show-menu");
    
    // 4. Basic logic to change button text based on menu state
    if (navLinks.classList.contains("show-menu")) {
        menuBtn.innerText = "Close";
    } else {
        menuBtn.innerText = "Menu";
    }
});
