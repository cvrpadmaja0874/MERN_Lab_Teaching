/*
 * Week 1: JavaScript Fundamentals
 * Topic 4: JavaScript Operators
 * File: 04-operators.js
 */

// 1. Arithmetic Operators
console.log("\n1. ARITHMETIC OPERATORS");

let marks1 = 80;
let marks2 = 90;

console.log("Addition:", marks1 + marks2);
console.log("Subtraction:", marks1 - marks2);
console.log("Multiplication:", marks1 * marks2);
console.log("Division:", marks1 / marks2);
console.log("Remainder:", marks1 % marks2);
console.log("Exponentiation:", 2 ** 3);

// 2. Addition Operator and String Concatenation
console.log("\n2. ADDITION AND STRING CONCATENATION");

console.log(10 + 20);
console.log("Java" + "Script");
console.log("Marks: " + 90);

// 3. Assignment Operators
console.log("\n3. ASSIGNMENT OPERATORS");

let totalMarks = 100;

console.log("Initial Marks:", totalMarks);

totalMarks += 20;
console.log("After += 20:", totalMarks);

totalMarks -= 10;
console.log("After -= 10:", totalMarks);

totalMarks *= 2;
console.log("After *= 2:", totalMarks);

totalMarks /= 2;
console.log("After /= 2:", totalMarks);

totalMarks %= 30;
console.log("After %= 30:", totalMarks);

totalMarks **= 2;
console.log("After **= 2:", totalMarks);

// 4. Comparison Operators
console.log("\n4. COMPARISON OPERATORS");

let age = 20;

console.log("Equal:", 10 == "10");
console.log("Strict Equal:", 10 === "10");
console.log("Not Equal:", 10 != "20");
console.log("Strict Not Equal:", 10 !== "10");
console.log("Greater Than:", age > 18);
console.log("Less Than:", age < 18);
console.log("Greater Than or Equal:", age >= 20);
console.log("Less Than or Equal:", age <= 18);

// 5. Logical Operators
console.log("\n5. LOGICAL OPERATORS");

let marks = 75;
let attendance = 85;

console.log("AND:", marks >= 40 && attendance >= 75);
console.log("OR:", marks >= 90 || attendance >= 75);
console.log("NOT:", !(marks >= 40));

// 6. Short-Circuit Evaluation
console.log("\n6. SHORT-CIRCUIT EVALUATION");

console.log("Hello" && "JavaScript");
console.log(0 && "JavaScript");

console.log("" || "Default Value");
console.log("Student" || "Default Value");

// 7. Increment and Decrement Operators
console.log("\n7. INCREMENT AND DECREMENT");

let count = 10;

console.log("Initial Count:", count);
console.log("Post-increment:", count++);
console.log("After Post-increment:", count);

console.log("Pre-increment:", ++count);
console.log("After Pre-increment:", count);

console.log("Post-decrement:", count--);
console.log("After Post-decrement:", count);

console.log("Pre-decrement:", --count);
console.log("After Pre-decrement:", count);

// 8. Ternary Operator
console.log("\n8. TERNARY OPERATOR");

let studentMarks = 65;

let result = studentMarks >= 40 ? "Pass" : "Fail";

console.log("Student Result:", result);

// 9. String Operators
console.log("\n9. STRING OPERATORS");

let firstName = "Ananya";
let lastName = "Reddy";

let fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);

let message = "Welcome";
message += " to JavaScript";

console.log(message);

// 10. Type Operators
console.log("\n10. TYPE OPERATORS");

let studentAge = 20;
let subjects = ["Java", "JavaScript", "React"];

console.log("Type of Age:", typeof studentAge);
console.log("Is Array:", subjects instanceof Array);
console.log("Is Object:", subjects instanceof Object);

// 11. Operator Precedence
console.log("\n11. OPERATOR PRECEDENCE");

let calculation1 = 10 + 5 * 2;
let calculation2 = (10 + 5) * 2;

console.log("Without Parentheses:", calculation1);
console.log("With Parentheses:", calculation2);

// 12. Practical Student Management Example
console.log("\n12. STUDENT MANAGEMENT SYSTEM");

let finalMarks = 85;
let studentAttendance = 90;

let minimumMarks = 40;
let minimumAttendance = 75;

let isPassed = finalMarks >= minimumMarks;
let isEligible = studentAttendance >= minimumAttendance;

let canReceiveCertificate = isPassed && isEligible;

console.log("Student Marks:", finalMarks);
console.log("Attendance:", studentAttendance);
console.log("Passed:", isPassed);
console.log("Eligible:", isEligible);
console.log("Can Receive Certificate:", canReceiveCertificate);