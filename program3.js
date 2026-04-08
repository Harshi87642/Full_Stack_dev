// Create student object
let student = {
    name: "John Doe",
    grade: 85,
    subjects: ["Math", "Science", "History"]
};

// Add pass/fail
if (student.grade >= 60) {
    student.passed = true;
} else {
    student.passed = false;
}

// Print details (VERY EASY)
console.log("Name: " + student.name);
console.log("Grade: " + student.grade);
console.log("Subjects: " + student.subjects.join(", "));
console.log("Passed: " + student.passed);