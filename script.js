// This opens and closes the hamburger menu on small screens

var menuOpen = false;

function toggleMenu() {
    var menu = document.getElementById("mobileNavMenu");

    if (menuOpen == false) {
        menu.style.display = "block";
        menuOpen = true;
    } else {
        menu.style.display = "none";
        menuOpen = false;
    }
}



// The button appears when the user scrolls down 300px

window.onscroll = function () {
    var topBtn = document.getElementById("topBtn");

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

    // Also animate skill bars when skills section is visible
    animateSkillsIfVisible();
};



// Shows only cards that match the selected category

function filterPosts(category, clickedButton) {

    // Update which button looks active
    var allButtons = document.querySelectorAll(".filter");
    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }
    clickedButton.classList.add("active");

    // Show or hide cards based on category
    var allCards = document.querySelectorAll(".card");
    var visibleCount = 0;

    for (var i = 0; i < allCards.length; i++) {
        var cardCategory = allCards[i].getAttribute("data-cat");

        if (category === "all" || cardCategory === category) {
            allCards[i].classList.remove("hidden");
            visibleCount++;
        } else {
            allCards[i].classList.add("hidden");
        }
    }

    // Show a message if no cards are found
    var noPostsMsg = document.getElementById("noPostsMsg");
    if (visibleCount === 0) {
        noPostsMsg.style.display = "block";
    } else {
        noPostsMsg.style.display = "none";
    }
}


// Fills the skill bars when the skills section is scrolled into view

var skillsAnimated = false;

function animateSkillsIfVisible() {
    if (skillsAnimated) return;

    var skillsSection = document.getElementById("skills");
    var sectionTop = skillsSection.getBoundingClientRect().top;
    var windowHeight = window.innerHeight;

    // Check if section is visible on screen
    if (sectionTop < windowHeight - 100) {
        var bars = document.querySelectorAll(".bar-fill");

        for (var i = 0; i < bars.length; i++) {
            var targetWidth = bars[i].getAttribute("data-w");
            bars[i].style.width = targetWidth + "%";
        }

        skillsAnimated = true; // Only animate once
    }
}


// Checks the form before "sending" and shows errors if fields are empty

function sendMessage() {

    // Get the input values
    var name    = document.getElementById("inputName").value.trim();
    var email   = document.getElementById("inputEmail").value.trim();
    var message = document.getElementById("inputMessage").value.trim();

    // Get the error elements
    var errName    = document.getElementById("errName");
    var errEmail   = document.getElementById("errEmail");
    var errMessage = document.getElementById("errMessage");

    // Get the input fields
    var nameField    = document.getElementById("inputName");
    var emailField   = document.getElementById("inputEmail");
    var messageField = document.getElementById("inputMessage");

    // Clear previous errors first
    errName.classList.remove("show");
    errEmail.classList.remove("show");
    errMessage.classList.remove("show");
    nameField.classList.remove("input-error");
    emailField.classList.remove("input-error");
    messageField.classList.remove("input-error");

    var isValid = true;

    // Check name
    if (name === "") {
        errName.classList.add("show");
        nameField.classList.add("input-error");
        isValid = false;
    }

    // Check email (simple check - must have @ and a dot after it)
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        errEmail.classList.add("show");
        emailField.classList.add("input-error");
        isValid = false;
    }

    // Check message
    if (message === "") {
        errMessage.classList.add("show");
        messageField.classList.add("input-error");
        isValid = false;
    }

    // If everything is valid, show success message
    if (isValid) {
        document.getElementById("successBox").style.display = "block";

        // Clear the form fields
        document.getElementById("inputName").value    = "";
        document.getElementById("inputEmail").value   = "";
        document.getElementById("inputMessage").value = "";

        // Hide success message after 4 seconds
        setTimeout(function () {
            document.getElementById("successBox").style.display = "none";
        }, 4000);
    }
}


// Changes which nav link is highlighted based on scroll position

window.addEventListener("scroll", function () {

    var sections  = document.querySelectorAll("section");
    var navLinks  = document.querySelectorAll(".nav-links a");

    sections.forEach(function (section) {
        var top    = section.offsetTop - 80;
        var bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
            var id = section.getAttribute("id");

            navLinks.forEach(function (link) {
                link.style.color = "#333";
                if (link.getAttribute("href") === "#" + id) {
                    link.style.color = "#2e7d32";
                }
            });
        }
    });
});