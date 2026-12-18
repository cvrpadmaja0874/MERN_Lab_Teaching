/*
 * Week 1: JavaScript Fundamentals
 * Topic 5: JavaScript Conditional Statements
 * File: 05-conditional-statements.js
 */

// 1. Simple if Statement
console.log("\n1. IF STATEMENT");

let marks = 75;

if (marks >= 40) {
    console.log("Student Passed");
}

// 2. if-else Statement
console.log("\n2. IF-ELSE STATEMENT");

let studentMarks = 35;

if (studentMarks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// 3. else-if Ladder
console.log("\n3. ELSE-IF LADDER");

let score = 85;

if (score >= 90) {
    console.log("Grade A");
} else if (score >= 80) {
    console.log("Grade B");
} else if (score >= 70) {
    console.log("Grade C");
} else if (score >= 60) {
    console.log("Grade D");
} else if (score >= 40) {
    console.log("Grade E");
} else {
    console.log("Fail");
}

// 4. Nested if Statement
console.log("\n4. NESTED IF STATEMENT");

let examMarks = 65;
let attendance = 80;

if (examMarks >= 40) {
    if (attendance >= 75) {
        console.log("Eligible for Examination");
    } else {
        console.log("Insufficient Attendance");
    }
} else {
    console.log("Student Failed");
}

// 5. switch Statement
console.log("\n5. SWITCH STATEMENT");

let department = "CSE";

switch (department) {
    case "CSE":
        console.log("Computer Science and Engineering");
        break;

    case "ECE":
        console.log("Electronics and Communication Engineering");
        break;

    case "ME":
        console.log("Mechanical Engineering");
        break;

    default:
        console.log("Invalid Department");
}

// 6. Fall-Through in switch
console.log("\n6. SWITCH FALL-THROUGH");

let choice = 1;

switch (choice) {
    case 1:
        console.log("Add Student");

    case 2:
        console.log("Update Student");
        break;

    default:
        console.log("Invalid Choice");
}

// 7. Truthy and Falsy Values in Conditions
console.log("\n7. TRUTHY AND FALSY VALUES");

let studentName = "";

if (studentName) {
    console.log("Name Available");
} else {
    console.log("Name Not Available");
}

// 8. Practical Student Result Evaluation
console.log("\n8. STUDENT RESULT EVALUATION");

let finalMarks = 85;
let studentAttendance = 90;

if (finalMarks >= 40 && studentAttendance >= 75) {
    console.log("Result: Pass");
    console.log("Certificate: Eligible");
} else if (finalMarks < 40) {
    console.log("Result: Fail");
    console.log("Certificate: Not Eligible");
} else {
    console.log("Result: Pass");
    console.log("Certificate: Not Eligible due to Attendance");
}

// 9. User Role Selection
console.log("\n9. USER ROLE SELECTION");

let role = "admin";

switch (role) {
    case "admin":
        console.log("Full Access");
        break;

    case "teacher":
        console.log("Teacher Access");
        break;

    case "student":
        console.log("Student Access");
        break;

    default:
        console.log("Unknown Role");
}

// 10. Multiple Conditions
console.log("\n10. MULTIPLE CONDITIONS");

let age = 20;
let isRegistered = true;

if (age >= 18 && isRegistered) {
    console.log("Student Registration Valid");
} else {
    console.log("Student Registration Invalid");
}