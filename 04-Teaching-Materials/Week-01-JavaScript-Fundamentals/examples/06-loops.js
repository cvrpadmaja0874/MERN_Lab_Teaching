/*
 * Week 1: JavaScript Fundamentals
 * Topic 6: JavaScript Loops
 * File: 06-loops.js
 */

// 1. FOR LOOP
console.log("\n1. FOR LOOP");

for (let i = 1; i <= 5; i++) {
    console.log("Iteration:", i);
}

// 2. FOR LOOP - STUDENT NAMES
console.log("\n2. FOR LOOP - STUDENT NAMES");

let students = ["Ananya", "Rahul", "Priya", "Kiran", "Sneha"];

for (let i = 0; i < students.length; i++) {
    console.log("Student:", students[i]);
}

// 3. WHILE LOOP
console.log("\n3. WHILE LOOP");

let count = 1;

while (count <= 5) {
    console.log("Count:", count);
    count++;
}

// 4. DO-WHILE LOOP
console.log("\n4. DO-WHILE LOOP");

let number = 1;

do {
    console.log("Number:", number);
    number++;
} while (number <= 5);

// 5. DIFFERENCE BETWEEN WHILE AND DO-WHILE
console.log("\n5. WHILE VS DO-WHILE");

let value1 = 10;

while (value1 < 5) {
    console.log("While Loop Executed");
}

let value2 = 10;

do {
    console.log("Do-While Loop Executed");
} while (value2 < 5);

// 6. FOR...OF LOOP - ARRAY
console.log("\n6. FOR...OF LOOP - ARRAY");

let subjects = ["Java", "JavaScript", "React", "Node.js"];

for (let subject of subjects) {
    console.log("Subject:", subject);
}

// 7. FOR...OF LOOP - STRING
console.log("\n7. FOR...OF LOOP - STRING");

let course = "MERN";

for (let character of course) {
    console.log(character);
}

// 8. FOR...IN LOOP - OBJECT
console.log("\n8. FOR...IN LOOP - OBJECT");

let student = {
    studentId: 101,
    name: "Ananya",
    department: "CSE",
    marks: 85
};

for (let key in student) {
    console.log(key + ":", student[key]);
}

// 9. BREAK STATEMENT
console.log("\n9. BREAK STATEMENT");

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }

    console.log(i);
}

// 10. CONTINUE STATEMENT
console.log("\n10. CONTINUE STATEMENT");

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}

// 11. NESTED LOOPS - MULTIPLICATION TABLE
console.log("\n11. NESTED LOOPS");

for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}

// 12. PATTERN PRINTING
console.log("\n12. PATTERN PRINTING");

for (let i = 1; i <= 4; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}

// 13. STUDENT MARKS CALCULATION
console.log("\n13. STUDENT MARKS CALCULATION");

let marks = [85, 90, 78, 92, 88];

let total = 0;

for (let mark of marks) {
    total += mark;
}

let average = total / marks.length;

console.log("Total Marks:", total);
console.log("Average Marks:", average);

// 14. EMPLOYEE RECORD PROCESSING
console.log("\n14. EMPLOYEE RECORD PROCESSING");

let employee = {
    employeeId: 101,
    name: "Rahul",
    department: "IT",
    salary: 45000
};

for (let property in employee) {
    console.log(property + ":", employee[property]);
}

// 15. PRACTICAL APPLICATION - STUDENT RESULT PROCESSING
console.log("\n15. STUDENT RESULT PROCESSING");

let studentMarks = [85, 32, 76, 90, 25, 68];

for (let i = 0; i < studentMarks.length; i++) {
    if (studentMarks[i] < 40) {
        console.log("Student", i + 1, "- Fail");
        continue;
    }

    console.log("Student", i + 1, "- Pass");
}