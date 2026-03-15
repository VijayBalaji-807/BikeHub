// Check login status

let loginStatus = localStorage.getItem("isLoggedIn");

if(loginStatus !== "true"){

alert("Please login first!");

window.location.href = "login.html";

}


function logout(){

localStorage.removeItem("isLoggedIn");

window.location.href="login.html";

}