function addRecommendation() {

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    if(message.trim() === ""){
        alert("Please enter a recommendation.");
        return;
    }

    let recommendationDiv =
        document.getElementById("recommendation-list");

    let newRecommendation =
        document.createElement("div");

    newRecommendation.className = "recommendation";

    newRecommendation.innerHTML =
        `"${message}" - <strong>${name || "Anonymous"}</strong>`;

    recommendationDiv.appendChild(newRecommendation);

    alert("Thank you! Your recommendation has been submitted successfully.");

    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
}