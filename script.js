// Show / Hide Pages
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";
}

// Search Function (No data-name needed)
function searchBike() {
    let input = document.getElementById("searchInput").value.toLowerCase().trim();

    let bikes = document.querySelectorAll("#bike .container");

    let found = false;

    bikes.forEach(bike => {

        // Get bike name from <h1>
        let bikeName = bike.querySelector("h1").innerText.toLowerCase();

        if (bikeName.includes(input)) {
            bike.style.display = "flex"; // show
            found = true;
        } else {
            bike.style.display = "none"; // hide
        }
    });

    if (found) {
        showPage("bike");
    } else {
        alert("Bike not found!");
    }
}

// Load default page
document.addEventListener("DOMContentLoaded", function () {
    showPage("search");
});

document.getElementById("searchInput").addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        searchBike();
    }
});