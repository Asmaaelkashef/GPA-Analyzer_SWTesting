let courses = [];


const courseNameInput = document.getElementById("courseName");
const gradeInput      = document.getElementById("grade");
const creditInput     = document.getElementById("credit");
const courseList      = document.getElementById("courseList");
const statsPanel      = document.getElementById("statsPanel");


function showError(msg) {
  document.getElementById("errorModalMsg").textContent = msg;
  document.getElementById("errorOverlay").classList.add("visible");
}

function closeErrorModal() {
  document.getElementById("errorOverlay").classList.remove("visible");
}


document.getElementById("errorOverlay").addEventListener("click", function (e) {
  if (e.target === this) closeErrorModal();
});


document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeErrorModal();
});

function getInputs() {
  return {
    name:   courseNameInput.value.trim(),
    grade:  gradeInput.value.trim() === "" ? NaN : parseFloat(gradeInput.value),
    credit: parseFloat(creditInput.value),
  };
}

function clearInputs() {
  courseNameInput.value = "";
  gradeInput.value      = "";
  creditInput.value     = "";
}


function renderCourses() {
  if (courses.length === 0) {
    courseList.innerHTML = '<p class="empty-msg">No courses added yet. Start by adding a course above.</p>';
    return;
  }
  courseList.innerHTML = courses
    .map(
      (c, i) =>
        '<div class="course-card" data-index="' + i + '">' +
        '<div class="course-header">' +
        '<span class="course-name">' + c.name + '</span>' +
        '<button class="remove-btn" onclick="handleRemove(\'' + c.name + '\')">✕</button>' +
        '</div>' +
        '<div class="course-meta">' +
        '<span class="badge credit-badge">' + c.credit + ' cr</span>' +
        '<span class="badge grade-badge ' + gradeClass(c.grade) + '">' +
        (c.grade !== null ? c.grade + ' pts' : 'No grade') +
        '</span>' +
        '</div></div>'
    )
    .join("");
}

function gradeClass(grade) {
  if (grade === null) return "no-grade";
  if (grade >= 90) return "excellent";
  if (grade >= 80) return "good";
  if (grade >= 70) return "average";
  if (grade >= 60) return "below-avg";
  return "failing";
}

function renderStats() {
  const gradedCourses = courses.filter((c) => c.grade !== null);
  if (gradedCourses.length === 0) {
    statsPanel.innerHTML = '<p class="empty-msg">Add grades to see statistics.</p>';
    return;
  }

  const gpa          = calculateGPA(courses);
  const status       = checkAcademicStatus(gpa);
  const highest      = getHighestGrade(courses);
  const lowest       = getLowestGrade(courses);
  const avg          = getAverageGrade(courses);
  const totalCredits = getTotalCredits(courses);
  const statusClass  = status.toLowerCase().replace(" ", "-");

  statsPanel.innerHTML =
    '<div class="stat-grid">' +
    '<div class="stat-item gpa-item"><span class="stat-label">GPA</span><span class="stat-value gpa-value">' + gpa.toFixed(2) + '</span></div>' +
    '<div class="stat-item status-item ' + statusClass + '"><span class="stat-label">Status</span><span class="stat-value">' + status + '</span></div>' +
    '<div class="stat-item"><span class="stat-label">Highest Grade</span><span class="stat-value">' + highest + '</span></div>' +
    '<div class="stat-item"><span class="stat-label">Lowest Grade</span><span class="stat-value">' + lowest + '</span></div>' +
    '<div class="stat-item"><span class="stat-label">Average Grade</span><span class="stat-value">' + avg.toFixed(1) + '</span></div>' +
    '<div class="stat-item"><span class="stat-label">Total Credits</span><span class="stat-value">' + totalCredits + '</span></div>' +
    '</div>';
}

function refresh() {
  renderCourses();
  renderStats();
}

function handleAddCourse() {
  const { name, credit } = getInputs();
  try {
    addCourse(courses, name, credit);
    clearInputs();
    refresh();
  } catch (e) {
    showError(e.message);
  }
}

function handleAddGrade() {
  const { name, grade } = getInputs();
  try {
    addGrade(courses, name, grade);
    clearInputs();
    refresh();
  } catch (e) {
    showError(e.message);
  }
}

function handleUpdateGrade() {
  const { name, grade } = getInputs();
  try {
    updateGrade(courses, name, grade);
    clearInputs();
    refresh();
  } catch (e) {
    showError(e.message);
  }
}

function handleRemove(name) {
  try {
    removeCourse(courses, name);
    refresh();
  } catch (e) {
    showError(e.message);
  }
}

function handleRemoveByInput() {
  const name = document.getElementById("removeName").value.trim();
  try {
    removeCourse(courses, name);
    document.getElementById("removeName").value = "";
    refresh();
  } catch (e) {
    showError(e.message);
  }
}

function handleCalculate() {
  const gradedCourses = courses.filter((c) => c.grade !== null);
  if (gradedCourses.length === 0) {
    showError("No grades added yet. Please add grades first.");
    return;
  }
  renderStats();
  statsPanel.scrollIntoView({ behavior: "smooth" });
}


refresh();
