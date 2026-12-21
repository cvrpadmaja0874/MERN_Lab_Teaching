/*
 * Week 1: JavaScript Fundamentals
 * Topic 3: JavaScript Data Types
 * File: 03-data-types.js
 */

// --------------------------------------------------
// 1. Primitive Data Types
// --------------------------------------------------

console.log("\n1. PRIMITIVE DATA TYPES");

let studentAge = 20;
let studentName = "Ananya";
let isRegistered = true;
let studentEmail;
let studentAddress = null;
let largeNumber = 12345678901234567890n;
let studentId = Symbol("studentId");

console.log(studentAge, typeof studentAge);
console.log(studentName, typeof studentName);
console.log(isRegistered, typeof isRegistered);
console.log(studentEmail, typeof studentEmail);
console.log(studentAddress, typeof studentAddress);
console.log(largeNumber, typeof largeNumber);
console.log(studentId, typeof studentId);


// --------------------------------------------------
// 2. Special Number Values
// --------------------------------------------------

console.log("\n2. SPECIAL NUMBER VALUES");

console.log(10 / 0);
console.log(-10 / 0);
console.log("Hello" * 2);

console.log(typeof Infinity);
console.log(typeof NaN);


// --------------------------------------------------
// 3. Non-Primitive Data Types
// --------------------------------------------------

console.log("\n3. NON-PRIMITIVE DATA TYPES");

// Object
let student = {
    studentId: 101,
    name: "Ananya",
    department: "CSE"
};

console.log(student);
console.log(typeof student);

// Array
let marks = [85, 90, 78, 92];

console.log(marks);
console.log(typeof marks);
console.log(Array.isArray(marks));

// Function
function calculateTotal(a, b) {
    return a + b;
}

console.log(calculateTotal(10, 20));
console.log(typeof calculateTotal);


// --------------------------------------------------
// 4. Primitive and Object Assignment
// --------------------------------------------------

console.log("\n4. PRIMITIVE AND OBJECT ASSIGNMENT");

// Primitive assignment
let a = 10;
let b = a;

b = 20;

console.log("a:", a);
console.log("b:", b);

// Object assignment
let student1 = {
    name: "Ananya"
};

let student2 = student1;

student2.name = "Rahul";

console.log("Student 1:", student1.name);
console.log("Student 2:", student2.name);


// --------------------------------------------------
// 5. Type Conversion
// --------------------------------------------------

console.log("\n5. TYPE CONVERSION");

// String to Number
let age = "20";
let numericAge = Number(age);

console.log(numericAge, typeof numericAge);

// Number to String
let studentMarks = 85;
let marksString = String(studentMarks);

console.log(marksString, typeof marksString);

// Conversion to Boolean
console.log(Boolean(1));
console.log(Boolean(0));
console.log(Boolean("Hello"));
console.log(Boolean(""));


// --------------------------------------------------
// 6. Type Coercion
// --------------------------------------------------

console.log("\n6. TYPE COERCION");

let additionResult = "10" + 5;
let subtractionResult = "10" - 5;

console.log(additionResult, typeof additionResult);
console.log(subtractionResult, typeof subtractionResult);


// --------------------------------------------------
// 7. Truthy and Falsy Values
// --------------------------------------------------

console.log("\n7. TRUTHY AND FALSY VALUES");

console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));

console.log(Boolean(10));
console.log(Boolean("Hello"));
console.log(Boolean([]));
console.log(Boolean({}));


// --------------------------------------------------
// 8. Practical Student Record
// --------------------------------------------------

console.log("\n8. STUDENT MANAGEMENT SYSTEM");

let studentRecord = {
    studentId: 101,
    studentName: "Ananya",
    age: 20,
    marks: 85.5,
    isRegistered: true,
    email: null,
    skills: ["Java", "JavaScript", "React"]
};

console.log("Student ID:", studentRecord.studentId);
console.log("Name:", studentRecord.studentName);
console.log("Age:", studentRecord.age);
console.log("Marks:", studentRecord.marks);
console.log("Registered:", studentRecord.isRegistered);
console.log("Email:", studentRecord.email);
console.log("Skills:", studentRecord.skills);

console.log("\nData Type Verification:");

console.log(typeof studentRecord.studentId);
console.log(typeof studentRecord.studentName);
console.log(typeof studentRecord.age);
console.log(typeof studentRecord.marks);
console.log(typeof studentRecord.isRegistered);
console.log(typeof studentRecord.email);
console.log(Array.isArray(studentRecord.skills));