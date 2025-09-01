function getLetterGrade(score) {
  if (score >= 90 && score <= 100) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else if (score >= 0) {
    return "F";
  } else {
    return "Invalid";
  }
}

function calculateGrade() {
  const score = parseInt(document.getElementById("scoreInput").value);
  const grade = getLetterGrade(score);
  const resultDiv = document.getElementById("result");

  if (grade === "Invalid") {
    resultDiv.textContent = "❌ Please enter a valid score (0-100)";
    resultDiv.style.color = "red";
  } else {
    resultDiv.textContent = `✅ Your Grade is: ${grade}`;
    resultDiv.style.color = "#222";
  }
}
