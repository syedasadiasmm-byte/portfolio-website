/* =========================
   MOBILE NAVIGATION
========================== */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click", function () {

    // Add/remove active class

    navLinks.classList.toggle("active");

});


/* =========================
   CLOSE MOBILE MENU
   WHEN LINK IS CLICKED
========================== */

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


/* =========================
   DARK / LIGHT MODE
========================== */

const themeBtn = document.getElementById("themeBtn");


themeBtn.addEventListener("click", function () {

    // Add/remove dark mode

    document.body.classList.toggle("dark-mode");


    // Change icon

    if (document.body.classList.contains("dark-mode")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});


/* =========================
   SCROLL ANIMATION
========================== */

const animatedElements =
    document.querySelectorAll(".animate");


window.addEventListener("scroll", function () {

    animatedElements.forEach(function (element) {

        const position =
            element.getBoundingClientRect().top;


        // Check if element is visible

        if (position < window.innerHeight - 100) {

            element.classList.add("show");

        }

    });

});


/* =========================
   CONTACT FORM VALIDATION
========================== */

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    // Stop page from refreshing

    event.preventDefault();


    // Get input values

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    // Check empty fields

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all fields.");

        return;

    }


    // Simple email check

    if (!email.includes("@")) {

        alert("Please enter a valid email address.");

        return;

    }


    // Success message

    alert("Message submitted successfully!");


    // Clear form

    contactForm.reset();

});