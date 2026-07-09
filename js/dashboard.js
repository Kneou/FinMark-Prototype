const role = localStorage.getItem("role");

const email = localStorage.getItem("email");

const welcome = document.getElementById("welcomeUser");

if(welcome){

welcome.innerHTML = "Welcome back, <strong>" + role + "</strong> (" + email + ") 👋";

}

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click",function(){

const answer = confirm("Do you want to sign out?");

if(answer){

localStorage.clear();

window.location.href="index.html";

}

});