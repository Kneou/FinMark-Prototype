const users = {
    "CEO": {
        email: "ceo@finmark.com",
        password: "CEO123",
        mfa: "111111"
    },

    "Finance": {
        email: "finance@finmark.com",
        password: "FIN123",
        mfa: "222222"
    },

    "Marketing": {
        email: "marketing@finmark.com",
        password: "MKT123",
        mfa: "333333"
    },

    "Data Analyst": {
        email: "analytics@finmark.com",
        password: "DATA123",
        mfa: "444444"
    },

    "IT Administrator": {
        email: "it@finmark.com",
        password: "IT123",
        mfa: "555555"
    },

    "Employee": {
        email: "employee@finmark.com",
        password: "EMP123",
        mfa: "666666"
    }
};

document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const role = document.getElementById("role").value;
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const mfa = document.getElementById("mfa").value.trim();

    const message = document.getElementById("message");

    message.style.color = "red";

    // Validation
    if (role === "") {
        message.innerHTML = "Please select your role.";
        return;
    }

    if (email === "") {
        message.innerHTML = "Please enter your email.";
        return;
    }

    if (password === "") {
        message.innerHTML = "Please enter your password.";
        return;
    }

    if (mfa === "") {
        message.innerHTML = "Please enter your MFA code.";
        return;
    }

    const user = users[role];

    if (!user) {
        message.innerHTML = "Invalid role selected.";
        return;
    }

    if (
        email !== user.email ||
        password !== user.password ||
        mfa !== user.mfa
    ) {
        message.innerHTML = "Invalid email, password, or MFA code.";
        return;
    }

    // Save login information
    localStorage.setItem("role", role);
    localStorage.setItem("email", email);

    message.style.color = "green";
    message.innerHTML = "Login Successful! Redirecting...";

    setTimeout(function () {

        switch (role) {

            case "CEO":
                window.location.href = "dashboard-ceo.html";
                break;

            case "Finance":
                window.location.href = "dashboard-finance.html";
                break;

            case "Marketing":
                window.location.href = "dashboard-marketing.html";
                break;

            case "Data Analyst":
                window.location.href = "dashboard-analytics.html";
                break;

            case "IT Administrator":
                window.location.href = "dashboard-it.html";
                break;

            case "Employee":
                window.location.href = "dashboard-employee.html";
                break;

            default:
                window.location.href = "index.html";
        }

    }, 1000);

});