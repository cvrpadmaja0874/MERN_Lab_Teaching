
// Topic 12: Callbacks and Higher-Order Functions
// File: 12-callbacks-and-higher-order-functions.js

console.log("===== 1. Basic Callback Function =====");

function displayMessage() {
    console.log("Welcome to JavaScript");
}

function executeFunction(callback) {
    callback();
}

executeFunction(displayMessage);


console.log("\n===== 2. Callback Using Anonymous Function =====");

function calculateResult(marks, callback) {
    const result = marks >= 40 ? "Pass" : "Fail";

    callback(result);
}

calculateResult(85, function (result) {
    console.log("Student Result:", result);
});


console.log("\n===== 3. Callback Using Arrow Function =====");

calculateResult(35, (result) => {
    console.log("Student Result:", result);
});


console.log("\n===== 4. Higher-Order Function =====");

function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log("Addition:", calculate(10, 5, add));
console.log("Multiplication:", calculate(10, 5, multiply));


console.log("\n===== 5. Returning a Function =====");

function createGreeting(greeting) {
    return function (name) {
        console.log(`${greeting}, ${name}!`);
    };
}

const sayHello = createGreeting("Hello");

sayHello("Ananya");
sayHello("Rahul");


console.log("\n===== 6. forEach() with Callback =====");

const students = ["Ananya", "Rahul", "Priya", "Kiran"];

students.forEach(function (student) {
    console.log("Student:", student);
});


console.log("\n===== 7. map() with Callback =====");

const marks = [80, 85, 90, 75];

const updatedMarks = marks.map((mark) => mark + 5);

console.log("Original Marks:", marks);
console.log("Updated Marks:", updatedMarks);


console.log("\n===== 8. filter() with Callback =====");

const allMarks = [35, 45, 78, 90, 30, 65];

const passedMarks = allMarks.filter((mark) => mark >= 40);

console.log("All Marks:", allMarks);
console.log("Passed Marks:", passedMarks);


console.log("\n===== 9. find() with Callback =====");

const studentRecords = [
    { id: 1, name: "Ananya", marks: 85 },
    { id: 2, name: "Rahul", marks: 35 },
    { id: 3, name: "Priya", marks: 90 },
    { id: 4, name: "Kiran", marks: 65 }
];

const selectedStudent = studentRecords.find(
    (student) => student.id === 3
);

console.log("Selected Student:", selectedStudent);


console.log("\n===== 10. reduce() with Callback =====");

const subjectMarks = [80, 85, 90, 75];

const totalMarks = subjectMarks.reduce(
    (total, mark) => total + mark,
    0
);

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", totalMarks / subjectMarks.length);


console.log("\n===== 11. Synchronous Callback =====");

function processStudent(callback) {
    console.log("Processing student record");

    callback();

    console.log("Processing completed");
}

processStudent(() => {
    console.log("Student record displayed");
});


console.log("\n===== 12. Asynchronous Callback =====");

console.log("Program started");

setTimeout(() => {
    console.log("Student data received");
}, 2000);

console.log("Program continues");


console.log("\n===== 13. Callback Hell Demonstration =====");

function getStudent(callback) {
    setTimeout(() => {
        console.log("Student details received");

        callback();
    }, 1000);
}

function getStudentMarks(callback) {
    setTimeout(() => {
        console.log("Student marks received");

        callback();
    }, 1000);
}

function displayStudentResult() {
    console.log("Student result displayed");
}

getStudent(() => {
    getStudentMarks(() => {
        displayStudentResult();
    });
});


console.log("\n===== 14. Student Record Processing =====");

const studentList = [
    { id: 1, name: "Ananya", marks: 85 },
    { id: 2, name: "Rahul", marks: 35 },
    { id: 3, name: "Priya", marks: 90 },
    { id: 4, name: "Kiran", marks: 65 }
];

// Display all students
console.log("\nAll Students:");

studentList.forEach((student) => {
    console.log(`${student.id} - ${student.name} - ${student.marks}`);
});

// Extract student names
const names = studentList.map((student) => student.name);

console.log("\nStudent Names:", names);

// Find passed students
const passedStudents = studentList.filter(
    (student) => student.marks >= 40
);

console.log("\nPassed Students:", passedStudents);

// Find a student by ID
const studentById = studentList.find(
    (student) => student.id === 3
);

console.log("\nSelected Student:", studentById);

// Calculate total marks
const total = studentList.reduce(
    (sum, student) => sum + student.marks,
    0
);

console.log("\nTotal Marks:", total);
console.log("Average Marks:", total / studentList.length);


console.log("\n===== End of Callbacks Demonstration =====");