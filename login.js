function register() {

    let username = document.getElementById("regUser").value;
    let password = document.getElementById("regPass").value;

    if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("bikeUser", username);
    localStorage.setItem("bikePass", password);

    alert("Account Created Successfully!");

    showLogin();

}



// function login() {

//     let username = document.getElementById("loginUser").value;
//     let password = document.getElementById("loginPass").value;

//     let storedUser = localStorage.getItem("bikeUser");
//     let storedPass = localStorage.getItem("bikePass");

//     if (username === storedUser && password === storedPass) {

//         alert("Login Successful!");

//         window.location.href = "index.html";

//     } else {

//         alert("Invalid User ID or Password");

//     }

// }

function login() {

    let username = document.getElementById("loginUser").value;
    let password = document.getElementById("loginPass").value;

    let storedUser = localStorage.getItem("bikeUser");
    let storedPass = localStorage.getItem("bikePass");

    if (username === storedUser && password === storedPass) {

        alert("Login Successful!");

        // Save login status
        localStorage.setItem("isLoggedIn", "true");

        window.location.href = "index.html";

    } else {

        alert("Invalid User ID or Password");

    }

}



function showRegister() {

    document.querySelector(".form-box").style.display = "none";
    document.getElementById("registerBox").style.display = "block";

}


function showLogin() {

    document.querySelector(".form-box").style.display = "block";
    document.getElementById("registerBox").style.display = "none";

}


// ----------------------------------------------------------------------------------------------------------------


