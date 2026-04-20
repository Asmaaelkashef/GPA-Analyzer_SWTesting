

function addCourse(courses, name, credit) {
  if (!name || name.trim() === "") {
    throw new Error("Course name is required");
  }
  if (credit <= 0 || isNaN(credit)) {
    throw new Error("Credit hours must be greater than zero");
  }
  courses.push({ name: name.trim(), grade: null, credit: Number(credit) });
}

function removeCourse(courses, courseName) {
  const index = courses.findIndex(
    (c) => c.name.toLowerCase() === courseName.trim().toLowerCase()
  );
  if (index === -1) {
    throw new Error("Course not found");
  }
  courses.splice(index, 1);
}

function addGrade(courses, courseName, grade) {
  const course = courses.find(
    (c) => c.name.toLowerCase() === courseName.trim().toLowerCase()
  );
  if (!course) {
    throw new Error("Course not found");
  }
  if (grade < 0 || grade > 100 || isNaN(grade)) {
    throw new Error("Grade must be between 0 and 100");
  }
  course.grade = Number(grade);
}

function updateGrade(courses, courseName, newGrade) {
  const course = courses.find(
    (c) => c.name.toLowerCase() === courseName.trim().toLowerCase()
  );
  if (!course) {
    throw new Error("Course not found");
  }
  if (newGrade < 0 || newGrade > 100 || isNaN(newGrade)) {
    throw new Error("Grade must be between 0 and 100");
  }
  course.grade = Number(newGrade);
}

function gradeToPoints(grade) {
  if (grade >= 90) return 4;
  if (grade >= 80) return 3;
  if (grade >= 70) return 2;
  if (grade >= 60) return 1;
  return 0;
}

function calculateGPA(courses) {
  //choose only courses with grades, ignore ungraded courses
  const graded = courses.filter((c) => c.grade !== null);
  if (graded.length === 0) return 0;
  const totalCredits = graded.reduce((sum, c) => sum + c.credit, 0);
  if (totalCredits === 0) return 0;
  const weightedPoints = graded.reduce(
    (sum, c) => sum + gradeToPoints(c.grade) * c.credit,
    0
  );
  return Math.round((weightedPoints / totalCredits) * 100) / 100;
}

function getHighestGrade(courses) {
  const graded = courses.filter((c) => c.grade !== null);
  if (graded.length === 0) return null;
  return Math.max(...graded.map((c) => c.grade));
}

function getLowestGrade(courses) {
  const graded = courses.filter((c) => c.grade !== null);
  if (graded.length === 0) return null;
  return Math.min(...graded.map((c) => c.grade));
}

function getAverageGrade(courses) {
  const graded = courses.filter((c) => c.grade !== null);
  if (graded.length === 0) return 0;
  const sum = graded.reduce((total, c) => total + c.grade, 0);
  return Math.round((sum / graded.length) * 100) / 100;
}

function getTotalCredits(courses) {
  return courses.reduce((sum, c) => sum + c.credit, 0);
}

function checkAcademicStatus(gpa) {
  if (gpa >= 3.5) return "Excellent";
  if (gpa >= 3) return "Very Good";
  if (gpa >= 2) return "Good";
  if (gpa >= 1) return "Pass";
  return "Fail";
}


if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    addCourse,
    removeCourse,
    addGrade,
    updateGrade,
    calculateGPA,
    getHighestGrade,
    getLowestGrade,
    getAverageGrade,
    getTotalCredits,
    checkAcademicStatus,
  };
}
