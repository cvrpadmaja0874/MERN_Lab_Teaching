/*
 * Week 1: JavaScript Fundamentals
 * Topic 7: JavaScript Functions
 * File: 07-functions.js
 */

// 1. BASIC FUNCTION DECLARATION
console.log("\n1. BASIC FUNCTION DECLARATION");

function displayWelcomeMessage() {
    console.log("Welcome to JavaScript Functions!");
}

displayWelcomeMessage();


// 2. FUNCTION WITH PARAMETERS
console.log("\n2. FUNCTION WITH PARAMETERS");

function displayStudent(name, department) {
    console.log("Student Name:", name);
    console.log("Department:", department);
}

displayStudent("Ananya", "CSE");
displayStudent("Rahul", "ECE");


// 3. FUNCTION WITH RETURN VALUE
console.log("\n3. FUNCTION WITH RETURN VALUE");

function calculateTotal(mark1, mark2, mark3) {
    let total = mark1 + mark2 + mark3;
    return total;
}

let totalMarks = calculateTotal(85, 90, 78);

console.log("Total Marks:", totalMarks);


// 4. FUNCTION DECLARATION HOISTING
console.log("\n4. FUNCTION DECLARATION HOISTING");

// Calling the function before its definition
displayCollegeName();

function displayCollegeName() {
    console.log("College: Institute of Aeronautical Engineering");
}


// 5. FUNCTION EXPRESSION
console.log("\n5. FUNCTION EXPRESSION");

const calculateAverage = function (total, subjects) {
    return total / subjects;
};

let average = calculateAverage(253, 3);

console.log("Average Marks:", average);


// 6. ARROW FUNCTION
console.log("\n6. ARROW FUNCTION");

const calculateProduct = (a, b) => {
    return a * b;
};

console.log("Product:", calculateProduct(10, 5));


// 7. ARROW FUNCTION WITH IMPLICIT RETURN
console.log("\n7. ARROW FUNCTION WITH IMPLICIT RETURN");

const square = number => number * number;

console.log("Square of 6:", square(6));


// 8. ARROW FUNCTION WITHOUT PARAMETERS
console.log("\n8. ARROW FUNCTION WITHOUT PARAMETERS");

const greet = () => console.log("Hello Students!");

greet();


// 9. DEFAULT PARAMETERS
console.log("\n9. DEFAULT PARAMETERS");

function displayStudentDetails(name, department = "CSE") {
    console.log("Name:", name);
    console.log("Department:", department);
}

displayStudentDetails("Priya");
displayStudentDetails("Kiran", "ECE");


// 10. GLOBAL AND LOCAL SCOPE
console.log("\n10. GLOBAL AND LOCAL SCOPE");

let college = "IARE";

function displayCollege() {
    let course = "MERN Stack";

    console.log("College:", college);
    console.log("Course:", course);
}

displayCollege();

console.log("Accessing global variable:", college);

// The following statement would cause a ReferenceError
// because course is local to displayCollege().
// console.log(course);


// 11. BLOCK SCOPE INSIDE A FUNCTION
console.log("\n11. BLOCK SCOPE INSIDE A FUNCTION");

function checkStudentResult() {
    let marks = 75;

    if (marks >= 40) {
        let result = "Pass";
        console.log("Student Result:", result);
    }

    console.log("Student Marks:", marks);

    // The following statement would cause a ReferenceError
    // because result is block-scoped.
    // console.log(result);
}

checkStudentResult();


// 12. PRACTICAL APPLICATION - STUDENT RESULT PROCESSING
console.log("\n12. STUDENT RESULT PROCESSING");

function displayStudent(name, rollNumber) {
    console.log("Student Name:", name);
    console.log("Roll Number:", rollNumber);
}

function calculateStudentTotal(m1, m2, m3) {
    return m1 + m2 + m3;
}

function calculateStudentAverage(total, subjects) {
    return total / subjects;
}

function checkStudentResult(average) {
    if (average >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

displayStudent("Ananya", 101);

let studentTotal = calculateStudentTotal(85, 90, 78);
let studentAverage = calculateStudentAverage(studentTotal, 3);
let studentResult = checkStudentResult(studentAverage);

console.log("Total Marks:", studentTotal);
console.log("Average Marks:", studentAverage);
console.log("Result:", studentResult);


// 13. MULTIPLE FUNCTION CALLS
console.log("\n13. MULTIPLE FUNCTION CALLS");

function calculateBonus(salary, bonusPercentage) {
    return salary * bonusPercentage / 100;
}

let employeeSalary = 45000;

console.log("Employee Salary:", employeeSalary);
console.log("Bonus:", calculateBonus(employeeSalary, 10));
console.log("Bonus:", calculateBonus(employeeSalary, 15));