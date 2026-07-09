const users = {

    CEO: {
        email: "ceo@finmark.com",
        password: "CEO123"
    },

    Finance: {
        email: "finance@finmark.com",
        password: "FIN123"
    },

    Marketing: {
        email: "marketing@finmark.com",
        password: "MKT123"
    },

    "Data Analyst": {
        email: "analytics@finmark.com",
        password: "DATA123"
    },

    "IT Administrator": {
        email: "it@finmark.com",
        password: "IT123"
    },

    Employee: {
        email: "employee@finmark.com",
        password: "EMP123"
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

    if(role===""){
        message.innerHTML="Please select your role.";
        return;
    }

    if(email===""){
        message.innerHTML="Please enter your email.";
        return;
    }

    if(password===""){
        message.innerHTML="Please enter your password.";
        return;
    }

    if(mfa===""){
        message.innerHTML="Please enter your MFA code.";
        return;
    }

    // Check credentials

    const user = users[role];

    if(email !== user.email || password !== user.password){

        message.innerHTML="Invalid Email or Password.";
        return;

    }

    // Save current login

    localStorage.setItem("role", role);
    localStorage.setItem("email", email);

    message.style.color="green";
    message.innerHTML="Login Successful!";

    setTimeout(()=>{

        switch(role){

            case "CEO":
                window.location.href="dashboard-ceo.html";
                break;

            case "Finance":
                window.location.href="dashboard-finance.html";
                break;

            case "Marketing":
                window.location.href="dashboard-marketing.html";
                break;

            case "IT Administrator":
                window.location.href="dashboard-it.html";
                break;

            case "Data Analyst":
                window.location.href="dashboard-analytics.html";
                break;

            case "Employee":
                window.location.href="dashboard-employee.html";
                break;

        }

    },1000);

});