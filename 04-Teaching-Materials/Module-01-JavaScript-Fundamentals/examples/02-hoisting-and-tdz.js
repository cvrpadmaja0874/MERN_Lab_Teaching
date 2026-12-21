/*
 * Topic 2: Hoisting and Temporal Dead Zone (TDZ)
 * MERN Stack Development Laboratory
 */

// --------------------------------------------------
// 1. Hoisting with var
// --------------------------------------------------

console.log("1. Hoisting with var");

console.log(studentName); // undefined

var studentName = "Ananya";

console.log(studentName); // Ananya


// --------------------------------------------------
// 2. Hoisting with let
// --------------------------------------------------

console.log("\n2. Hoisting with let");

try {
    console.log(studentAge); // ReferenceError
} catch (error) {
    console.log(error.name + ": " + error.message);
}

let studentAge = 20;

console.log(studentAge); // 20


// --------------------------------------------------
// 3. Hoisting with const
// --------------------------------------------------

console.log("\n3. Hoisting with const");

try {
    console.log(collegeName); // ReferenceError
} catch (error) {
    console.log(error.name + ": " + error.message);
}

const collegeName = "ABC Engineering College";

console.log(collegeName);


// --------------------------------------------------
// 4. Understanding Temporal Dead Zone
// --------------------------------------------------

console.log("\n4. Understanding TDZ");

{
    // The TDZ for studentMarks begins when this block is entered.

    try {
        console.log(studentMarks);
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    let studentMarks = 85;

    // TDZ ends after the declaration is evaluated.
    console.log("Student Marks:", studentMarks);
}


// --------------------------------------------------
// 5. Summary
// --------------------------------------------------

console.log("\n5. Summary");

console.log("var: Accessible before declaration as undefined.");
console.log("let: Cannot be accessed before initialization.");
console.log("const: Cannot be accessed before initialization.");