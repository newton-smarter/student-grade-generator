// gradeGenerator.js
// Converts marks (0-100) to grade A, B, C, D, E and provides simple UI integration.

function generateGrade(marks) {
  // coerce to number
  const n = Number(marks);
  if (Number.isNaN(n) || n < 0 || n > 100) {
    return "Invalid input. Enter a number between 0 and 100.";
  }
  if (n >= 80) return "A";
  if (n >= 60) return "B";
  if (n >= 50) return "C";
  if (n >= 40) return "D";
  return "E";
}

// UI wiring (works when loaded from index.html)
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("marks");
  const btn = document.getElementById("gradeBtn");
  const result = document.getElementById("result");

  if (!input || !btn || !result) return;

  btn.addEventListener("click", () => {
    const marks = input.value;
    const grade = generateGrade(marks);
    result.textContent = `Grade: ${grade}`;
  });

  // allow Enter key to submit
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btn.click();
  });
});
