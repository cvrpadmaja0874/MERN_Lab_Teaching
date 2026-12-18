
// Topic 10: JavaScript Strings and String Methods
// File: 10-strings.js

console.log("===== 1. Creating Strings =====");

let studentName = "Ananya";
let course = 'Computer Science';
let college = `ABC Engineering College`;

console.log("Student Name:", studentName);
console.log("Course:", course);
console.log("College:", college);


console.log("\n===== 2. String Length =====");

let language = "JavaScript";

console.log("String:", language);
console.log("Length:", language.length);


console.log("\n===== 3. Accessing Characters =====");

console.log("First Character:", language[0]);
console.log("Second Character:", language[1]);
console.log("Character at Index 4:", language.charAt(4));

console.log("Character at Invalid Index:", language[20]);
console.log("charAt Invalid Index:", language.charAt(20));


console.log("\n===== 4. String Immutability =====");

let programmingLanguage = "JavaScript";

programmingLanguage[0] = "Y";

console.log("After Changing First Character:", programmingLanguage);

programmingLanguage = "TypeScript";

console.log("After Assigning New String:", programmingLanguage);


console.log("\n===== 5. Changing Letter Case =====");

let name = "ananya reddy";

console.log("Original Name:", name);
console.log("Uppercase:", name.toUpperCase());
console.log("Lowercase:", name.toLowerCase());


console.log("\n===== 6. Removing Whitespace =====");

let userInput = "   Student Management System   ";

console.log("Original Input:", `"${userInput}"`);
console.log("Using trim():", `"${userInput.trim()}"`);
console.log("Using trimStart():", `"${userInput.trimStart()}"`);
console.log("Using trimEnd():", `"${userInput.trimEnd()}"`);


console.log("\n===== 7. Searching Within Strings =====");

let message = "Welcome to JavaScript Programming";

console.log("Includes JavaScript:", message.includes("JavaScript"));
console.log("Includes Python:", message.includes("Python"));
console.log("Starts With Welcome:", message.startsWith("Welcome"));
console.log("Ends With Programming:", message.endsWith("Programming"));
console.log("Index of JavaScript:", message.indexOf("JavaScript"));
console.log("Index of Python:", message.indexOf("Python"));


console.log("\n===== 8. Extracting String Portions =====");

let courseName = "JavaScript Programming";

console.log("Original String:", courseName);
console.log("slice(0, 10):", courseName.slice(0, 10));
console.log("slice(11):", courseName.slice(11));
console.log("slice(-11):", courseName.slice(-11));
console.log("substring(0, 10):", courseName.substring(0, 10));


console.log("\n===== 9. Replacing String Content =====");

let announcement = "Java is popular. Java is powerful.";

console.log("Original:", announcement);
console.log("replace():", announcement.replace("Java", "JavaScript"));
console.log("replaceAll():", announcement.replaceAll("Java", "JavaScript"));


console.log("\n===== 10. Concatenating Strings =====");

let firstName = "Ananya";
let lastName = "Reddy";

let fullName = firstName.concat(" ", lastName);

console.log("Using concat():", fullName);
console.log("Using + operator:", firstName + " " + lastName);


console.log("\n===== 11. Splitting a String =====");

let subjects = "Java,Python,JavaScript,DBMS";

let subjectArray = subjects.split(",");

console.log("Original String:", subjects);
console.log("After split():", subjectArray);
console.log("First Subject:", subjectArray[0]);
console.log("Number of Subjects:", subjectArray.length);


console.log("\n===== 12. Joining Array Elements =====");

let skills = ["HTML", "CSS", "JavaScript", "React"];

let skillString = skills.join(", ");

console.log("Original Array:", skills);
console.log("After join():", skillString);


console.log("\n===== 13. Comparing Strings =====");

let value1 = "JavaScript";
let value2 = "JavaScript";
let value3 = "javascript";

console.log("value1 === value2:", value1 === value2);
console.log("value1 === value3:", value1 === value3);

console.log(
    "Case-Insensitive Comparison:",
    value1.toLowerCase() === value3.toLowerCase()
);


console.log("\n===== 14. Template Literals =====");

let student = "Rahul";
let marks = 85;

console.log(`Student Name: ${student}`);
console.log(`Marks: ${marks}`);
console.log(`Result: ${marks >= 40 ? "Pass" : "Fail"}`);

let welcomeMessage = `Welcome to
JavaScript Programming
and MERN Stack Development`;

console.log(welcomeMessage);


console.log("\n===== 15. Student Management Example =====");

let studentDetails = {
    name: "   ananya reddy   ",
    email: "ANANYA@EXAMPLE.COM",
    course: "Full Stack Development"
};

// Format student information
let formattedName = studentDetails.name.trim().toUpperCase();
let formattedEmail = studentDetails.email.trim().toLowerCase();

// Check basic email characteristics
let containsAtSymbol = formattedEmail.includes("@");
let endsWithCom = formattedEmail.endsWith(".com");

console.log(`Student Name: ${formattedName}`);
console.log(`Email: ${formattedEmail}`);
console.log(`Course: ${studentDetails.course}`);
console.log(`Contains @: ${containsAtSymbol}`);
console.log(`Ends With .com: ${endsWithCom}`);


console.log("\n===== End of Strings Demonstration =====");