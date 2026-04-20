const {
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
} = require("./gpaFunctions");



describe("addCourse", () => {
  test("Test 1 – should add course successfully", () => {
    const courses = [];
    addCourse(courses, "Math", 3);
    expect(courses.length).toBe(1);
  });

  test("Test 2 – should store correct course name", () => {
    const courses = [];
    addCourse(courses, "Math", 3);
    expect(courses[0].name).toBe("Math");
  });

  test("Test 3 – should store credit hours correctly", () => {
    const courses = [];
    addCourse(courses, "Math", 3);
    expect(courses[0].credit).toBe(3);
  });

  test("Test 4 – should throw error if name is empty", () => {
    const courses = [];
    expect(() => addCourse(courses, "", 3)).toThrow("Course name is required");
  });

  test("Test 5 – should throw error if credit ≤ 0", () => {
    const courses = [];
    expect(() => addCourse(courses, "Math", 0)).toThrow(
      "Credit hours must be greater than zero"
    );
    expect(() => addCourse(courses, "Math", -1)).toThrow(
      "Credit hours must be greater than zero"
    );
  });
});


describe("removeCourse", () => {
  test("Test 6 – should remove course successfully", () => {
    const courses = [{ name: "Math", grade: 90, credit: 3 }];
    removeCourse(courses, "Math");
    expect(courses.length).toBe(0);
  });

  test("Test 7 – should throw error if course not found", () => {
    const courses = [{ name: "Math", grade: 90, credit: 3 }];
    expect(() => removeCourse(courses, "Physics")).toThrow("Course not found");
  });
});



describe("addGrade", () => {
  test("Test 8 – should add grade successfully", () => {
    const courses = [{ name: "Math", grade: null, credit: 3 }];
    addGrade(courses, "Math", 88);
    expect(courses[0].grade).toBe(88);
  });

  test("Test 9 – should throw error if grade > 100", () => {
    const courses = [{ name: "Math", grade: null, credit: 3 }];
    expect(() => addGrade(courses, "Math", 105)).toThrow(
      "Grade must be between 0 and 100"
    );
  });

  test("Test 10 – should throw error if grade < 0", () => {
    const courses = [{ name: "Math", grade: null, credit: 3 }];
    expect(() => addGrade(courses, "Math", -5)).toThrow(
      "Grade must be between 0 and 100"
    );
  });

  test("Test 11 – should throw error if course not found", () => {
    const courses = [{ name: "Math", grade: null, credit: 3 }];
    expect(() => addGrade(courses, "Physics", 80)).toThrow("Course not found");
  });
});



describe("updateGrade", () => {
  test("Test 12 – should update grade successfully", () => {
    const courses = [{ name: "Math", grade: 70, credit: 3 }];
    updateGrade(courses, "Math", 95);
    expect(courses[0].grade).toBe(95);
  });

  test("Test 13 – should throw error if course not found", () => {
    const courses = [{ name: "Math", grade: 70, credit: 3 }];
    expect(() => updateGrade(courses, "Chemistry", 90)).toThrow(
      "Course not found"
    );
  });
});


describe("calculateGPA", () => {
  test("Test 14 – should calculate GPA correctly", () => {
    // Math: 90 → 4 pts × 3 credits = 12; Programming: 85 → 3 pts × 4 credits = 12
    // GPA = 24 / 7 ≈ 3.43
    const courses = [
      { name: "Math", grade: 90, credit: 3 },
      { name: "Programming", grade: 85, credit: 4 },
    ];
    expect(calculateGPA(courses)).toBeCloseTo(3.43, 1);
  });

  test("Test 15 – should work with multiple courses", () => {
    const courses = [
      { name: "A", grade: 95, credit: 3 }, 
      { name: "B", grade: 75, credit: 3 },
      { name: "C", grade: 65, credit: 3 }, 
    ];
  
    expect(calculateGPA(courses)).toBeCloseTo(2.33, 1);
  });

  test("Test 16 – should handle single course", () => {
    const courses = [{ name: "Math", grade: 92, credit: 4 }];
    expect(calculateGPA(courses)).toBe(4);
  });
});


describe("getHighestGrade", () => {
  test("Test 17 – should return highest grade", () => {
    const courses = [
      { name: "Math", grade: 90, credit: 3 },
      { name: "English", grade: 78, credit: 2 },
    ];
    expect(getHighestGrade(courses)).toBe(90);
  });

  test("Test 18 – should work with different values", () => {
    const courses = [
      { name: "A", grade: 55, credit: 3 },
      { name: "B", grade: 100, credit: 2 },
      { name: "C", grade: 73, credit: 1 },
    ];
    expect(getHighestGrade(courses)).toBe(100);
  });
});



describe("getLowestGrade", () => {
  test("Test 19 – should return lowest grade", () => {
    const courses = [
      { name: "Math", grade: 90, credit: 3 },
      { name: "English", grade: 55, credit: 2 },
      { name: "History", grade: 73, credit: 3 },
    ];
    expect(getLowestGrade(courses)).toBe(55);
  });
});



describe("getAverageGrade", () => {
  test("Test 20 – should calculate average grade", () => {
    const courses = [
      { name: "Math", grade: 90, credit: 3 },
      { name: "English", grade: 80, credit: 2 },
    ];
    expect(getAverageGrade(courses)).toBe(85);
  });
});



describe("getTotalCredits", () => {
  test("Test 21 – should calculate total credit hours", () => {
    const courses = [
      { name: "Math", grade: 90, credit: 3 },
      { name: "Programming", grade: 85, credit: 4 },
    ];
    expect(getTotalCredits(courses)).toBe(7);
  });
});



describe("checkAcademicStatus", () => {
  test("Test 22 – should return Excellent for GPA ≥ 3.5", () => {
    expect(checkAcademicStatus(3.5)).toBe("Excellent");
    expect(checkAcademicStatus(4.0)).toBe("Excellent");
  });

  test("Test 23 – should return Very Good for GPA ≥ 3", () => {
    expect(checkAcademicStatus(3.0)).toBe("Very Good");
    expect(checkAcademicStatus(3.4)).toBe("Very Good");
  });

  test("Test 24 – should return Good for GPA ≥ 2", () => {
    expect(checkAcademicStatus(2.0)).toBe("Good");
    expect(checkAcademicStatus(2.9)).toBe("Good");
  });

  test("Test 25 – should return Pass for GPA ≥ 1", () => {
    expect(checkAcademicStatus(1.0)).toBe("Pass");
    expect(checkAcademicStatus(1.9)).toBe("Pass");
  });

  test("Test 26 – should return Fail for GPA < 1", () => {
    expect(checkAcademicStatus(0)).toBe("Fail");
    expect(checkAcademicStatus(0.5)).toBe("Fail");
  });
});
