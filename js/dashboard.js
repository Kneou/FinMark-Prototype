// ==============================
// FinMark Dashboard Script
// ==============================

// Get user information
const role = localStorage.getItem("role") || "Guest";
const email = localStorage.getItem("email") || "guest@finmark.com";

// Welcome Message
const welcome = document.getElementById("welcomeUser");

if (welcome) {
    welcome.innerHTML = `Welcome back, <strong>${role}</strong> (${email}) 👋`;
}

// ------------------------------------
// Logout Button
// ------------------------------------
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {

        const answer = confirm("Are you sure you want to sign out?");

        if (answer) {

            localStorage.clear();

            window.location.href = "index.html";

        }

    });
}

// ------------------------------------
// Sidebar Active Menu
// ------------------------------------
const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        menuItems.forEach(function (li) {
            li.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// ------------------------------------
// Card Click Animation
// ------------------------------------
const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    card.addEventListener("click", function () {

        this.style.transform = "scale(0.97)";

        setTimeout(() => {
            this.style.transform = "scale(1)";
        }, 150);

    });

});

// ------------------------------------
// Notification Click
// ------------------------------------
const notifications = document.querySelectorAll(".panel ul li");

notifications.forEach(function (item) {

    item.addEventListener("click", function () {

        alert(this.innerText);

    });

});

// ------------------------------------
// Table Hover Effect
// ------------------------------------
const rows = document.querySelectorAll("table tr");

rows.forEach(function (row) {

    row.addEventListener("mouseenter", function () {

        this.style.background = "#eef4ff";

    });

    row.addEventListener("mouseleave", function () {

        this.style.background = "";

    });

});

// ------------------------------------
// Live Date & Time
// ------------------------------------
const clock = document.getElementById("clock");

function updateClock() {

    if (clock) {

        const now = new Date();

        clock.innerHTML = now.toLocaleString();

    }

}

updateClock();

setInterval(updateClock, 1000);

// ------------------------------------
// Fade In Animation
// ------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity .6s";

        document.body.style.opacity = "1";

    }, 100);

});