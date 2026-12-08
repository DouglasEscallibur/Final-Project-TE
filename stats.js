// Get the saved scores from the browser.
var stats = JSON.parse(localStorage.getItem("connectFourStats"));

// If no games have been played, use zero for every score.
if (stats === null) {
    stats = {
        blueWins: 0,
        redWins: 0,
        draws: 0,
        playerOne: "",
        playerTwo: ""
    };
}

// Put the saved scores on the page.
document.getElementById("blue-wins").textContent = stats.blueWins;
document.getElementById("red-wins").textContent = stats.redWins;
document.getElementById("draws").textContent = stats.draws;

if (stats.playerOne !== "" || stats.playerTwo !== "") {
    document.getElementById("last-players").textContent =
        stats.playerOne + " vs. " + stats.playerTwo;
}

// Clear the scores when the button is clicked.
document.getElementById("reset-stats").addEventListener("click", function() {
    var answer = confirm("Are you sure you want to clear all statistics?");

    if (answer) {
        localStorage.removeItem("connectFourStats");

        document.getElementById("blue-wins").textContent = "0";
        document.getElementById("red-wins").textContent = "0";
        document.getElementById("draws").textContent = "0";
        document.getElementById("last-players").textContent = "No players saved yet.";
        document.getElementById("reset-message").textContent = "Statistics cleared.";
    }
});
