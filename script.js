//Vitalii Nikitenko
//Date: 25/11/2025
//Script for Grade Calculator Application

document.addEventListener("DOMContentLoaded", function () {
  // Get references to all the important DOM elements we'll be working with
  const subjectCountInput = document.getElementById("subject-count");
  const generateSubjectsBtn = document.getElementById("generate-subjects");
  const subjectsContainer = document.getElementById("subjects-container");
  const calculateResultsBtn = document.getElementById("calculate-results");
  const resultsContainer = document.getElementById("results-container");
  const resultsBody = document.getElementById("results-body");
  const averageValue = document.getElementById("average-value");
  const averageGrade = document.getElementById("average-grade");
  const resetBtn = document.getElementById("reset-btn");
  const countError = document.getElementById("count-error");
  const resultsError = document.getElementById("results-error");

  // Set up event listeners for user interactions
  generateSubjectsBtn.addEventListener("click", generateSubjectInputs);
  calculateResultsBtn.addEventListener("click", calculateResults);
  resetBtn.addEventListener("click", resetApp);

  // This function creates input fields for each subject based on user input
  function generateSubjectInputs() {
    // Get the number of subjects from the input field
    const subjectCount = parseInt(subjectCountInput.value);

    // Check if the input is valid (a number between 1 and 20)
    if (isNaN(subjectCount) || subjectCount < 1 || subjectCount > 20) {
      countError.style.display = "block";
      return;
    }

    // Hide any previous error messages
    countError.style.display = "none";

    // Clear the container that will hold the subject inputs
    subjectsContainer.innerHTML = "";

    // Create an input field for each subject
    for (let i = 1; i <= subjectCount; i++) {
      // Create a container for each subject input
      const subjectDiv = document.createElement("div");
      subjectDiv.className = "subject-input";

      // Create a label for the subject
      const label = document.createElement("span");
      label.className = "subject-label";
      label.textContent = `Subject ${i}:`;

      // Create an input field for the mark
      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.max = "100";
      input.placeholder = "Enter mark (0-100)";
      input.id = `subject-${i}`;

      // Add the label and input to the container
      subjectDiv.appendChild(label);
      subjectDiv.appendChild(input);

      // Add the subject container to the main container
      subjectsContainer.appendChild(subjectDiv);
    }

    // Show the calculate button now that we have subject inputs
    calculateResultsBtn.style.display = "inline-block";
  }

  // This function calculates and displays the results
  function calculateResults() {
    // Get the number of subjects
    const subjectCount = parseInt(subjectCountInput.value);

    // Array to store all the marks
    const marks = [];

    // Flag to track if all inputs are valid
    let allValid = true;

    // Loop through each subject input
    for (let i = 1; i <= subjectCount; i++) {
      // Get the input element for this subject
      const markInput = document.getElementById(`subject-${i}`);

      // Get the value and convert to a number
      const mark = parseInt(markInput.value);

      // Check if the mark is valid (a number between 0 and 100)
      if (isNaN(mark) || mark < 0 || mark > 100) {
        // Highlight the invalid input
        markInput.style.borderColor = "#e74c3c";
        allValid = false;
      } else {
        // Reset the border color for valid inputs
        markInput.style.borderColor = "#e1e5ee";

        // Add the subject data to our marks array
        marks.push({
          subject: `Subject ${i}`,
          mark: mark,
          grade: calculateGrade(mark),
        });
      }
    }

    // If any inputs were invalid, show an error and stop processing
    if (!allValid) {
      resultsError.style.display = "block";
      return;
    }

    // Hide any previous error messages
    resultsError.style.display = "none";

    // Calculate the total of all marks
    const total = marks.reduce((sum, item) => sum + item.mark, 0);

    // Calculate the average mark
    const average = total / subjectCount;

    // Display the results
    displayResults(marks, average);
  }

  // This function determines the grade based on the score
  function calculateGrade(mark) {
    // Grade scale:
    // A: 90-100
    // B: 80-89
    // C: 70-79
    // D: 60-69
    // F: 0-59
    if (mark >= 90) return { grade: "A", class: "grade-A" };
    if (mark >= 80) return { grade: "B", class: "grade-B" };
    if (mark >= 70) return { grade: "C", class: "grade-C" };
    if (mark >= 60) return { grade: "D", class: "grade-D" };
    return { grade: "F", class: "grade-F" };
  }

  // This function displays the results in the table
  function displayResults(marks, average) {
    // Clear any previous results
    resultsBody.innerHTML = "";

    // Loop through each subject and add a row to the table
    marks.forEach((item) => {
      // Create a table row
      const row = document.createElement("tr");

      // Create and populate the subject cell
      const subjectCell = document.createElement("td");
      subjectCell.textContent = item.subject;

      // Create and populate the mark cell
      const markCell = document.createElement("td");
      markCell.textContent = `${item.mark}%`;

      // Create and populate the grade cell with appropriate styling
      const gradeCell = document.createElement("td");
      gradeCell.textContent = item.grade.grade;
      gradeCell.className = item.grade.class;

      // Add all cells to the row
      row.appendChild(subjectCell);
      row.appendChild(markCell);
      row.appendChild(gradeCell);

      // Add the row to the table body
      resultsBody.appendChild(row);
    });

    // Display the average mark
    averageValue.textContent = `${average.toFixed(1)}%`;

    // Calculate and display the average grade
    const avgGrade = calculateGrade(average);
    averageGrade.textContent = `Grade: ${avgGrade.grade}`;
    averageGrade.className = avgGrade.class;

    // Show the results section
    resultsContainer.style.display = "block";

    // Smoothly scroll to the results so the user can see them
    resultsContainer.scrollIntoView({ behavior: "smooth" });
  }

  // This function resets the application to its initial state
  function resetApp() {
    // Clear the subject count input
    subjectCountInput.value = "";

    // Reset the subjects container to its initial message
    subjectsContainer.innerHTML = "<p>Enter the number of subjects first.</p>";

    // Hide the calculate button
    calculateResultsBtn.style.display = "none";

    // Hide the results section
    resultsContainer.style.display = "none";

    // Hide any error messages
    countError.style.display = "none";
    resultsError.style.display = "none";
  }
});
