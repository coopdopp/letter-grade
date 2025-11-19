// Function to convert score to letter grade
function convertGrade() {
    let score = document.getElementById("scoreInput").valueAsNumber;

    // Truncate fractions (required: 62.9 → 62)
    score = Math.trunc(score);

    let grade = "";

    if (score >= 97) grade = "A+";
    else if (score >= 93) grade = "A";
    else if (score >= 90) grade = "A−";
    else if (score >= 87) grade = "B+";
    else if (score >= 83) grade = "B";
    else if (score >= 80) grade = "B−";
    else if (score >= 77) grade = "C+";
    else if (score >= 73) grade = "C";
    else if (score >= 70) grade = "C−";
    else if (score >= 67) grade = "D+";
    else if (score >= 63) grade = "D";
    else if (score >= 60) grade = "D−";
    else grade = "F";

    // Display the result
    document.getElementById("result").innerHTML = "Your grade is: " + grade;
}

// Attach click event listener
document.addEventListener("DOMContentLoaded", function () {
    let button = document.getElementById("convertButton");
    button.addEventListener("click", convertGrade);
});
