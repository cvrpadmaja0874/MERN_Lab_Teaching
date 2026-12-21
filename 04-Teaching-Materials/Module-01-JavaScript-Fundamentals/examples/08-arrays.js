/*
 * Week 1: JavaScript Fundamentals
 * Topic 8: JavaScript Arrays and Array Methods
 * File: 08-arrays.js
 */

// 1. CREATING ARRAYS
console.log("\n1. CREATING ARRAYS");

let subjects = ["Java", "JavaScript", "React", "Node.js"];

console.log("Subjects:", subjects);

let marks = new Array(85, 90, 78, 92);

console.log("Marks:", marks);


// 2. ACCESSING ARRAY ELEMENTS
console.log("\n2. ACCESSING ARRAY ELEMENTS");

let students = ["Ananya", "Rahul", "Priya", "Kiran"];

console.log("First Student:", students[0]);
console.log("Second Student:", students[1]);
console.log("Last Student:", students[students.length - 1]);


// 3. ARRAY LENGTH
console.log("\n3. ARRAY LENGTH");

console.log("Number of Students:", students.length);


// 4. MODIFYING ARRAY ELEMENTS
console.log("\n4. MODIFYING ARRAY ELEMENTS");

students[1] = "Sneha";

console.log("Updated Students:", students);


// 5. PUSH() - ADD ELEMENT AT THE END
console.log("\n5. PUSH()");

students.push("Rahul");

console.log("After push:", students);


// 6. POP() - REMOVE ELEMENT FROM THE END
console.log("\n6. POP()");

let removedStudent = students.pop();

console.log("Removed Student:", removedStudent);
console.log("After pop:", students);


// 7. UNSHIFT() - ADD ELEMENT AT THE BEGINNING
console.log("\n7. UNSHIFT()");

students.unshift("Arjun");

console.log("After unshift:", students);


// 8. SHIFT() - REMOVE ELEMENT FROM THE BEGINNING
console.log("\n8. SHIFT()");

let firstStudent = students.shift();

console.log("Removed Student:", firstStudent);
console.log("After shift:", students);


// 9. INDEXOF() AND INCLUDES()
console.log("\n9. SEARCHING ARRAY ELEMENTS");

let studentNames = ["Ananya", "Rahul", "Priya", "Kiran"];

console.log("Index of Priya:", studentNames.indexOf("Priya"));
console.log("Index of Sneha:", studentNames.indexOf("Sneha"));

console.log("Is Rahul available?", studentNames.includes("Rahul"));
console.log("Is Sneha available?", studentNames.includes("Sneha"));


// 10. FIND() AND FINDINDEX()
console.log("\n10. FIND() AND FINDINDEX()");

let studentMarks = [35, 65, 80, 90, 45];

let firstHighMark = studentMarks.find(mark => mark >= 80);
let firstHighMarkIndex = studentMarks.findIndex(mark => mark >= 80);

console.log("First Mark >= 80:", firstHighMark);
console.log("Index of First Mark >= 80:", firstHighMarkIndex);


// 11. SLICE() - EXTRACT ELEMENTS
console.log("\n11. SLICE()");

let courses = ["Java", "JavaScript", "React", "Node.js", "MongoDB"];

let selectedCourses = courses.slice(1, 4);

console.log("Selected Courses:", selectedCourses);
console.log("Original Courses:", courses);


// 12. SPLICE() - ADD ELEMENTS
console.log("\n12. SPLICE() - ADD");

let departments = ["CSE", "ECE", "EEE"];

departments.splice(1, 0, "IT");

console.log("After Adding:", departments);


// 13. SPLICE() - REMOVE ELEMENTS
console.log("\n13. SPLICE() - REMOVE");

departments.splice(2, 1);

console.log("After Removing:", departments);


// 14. SPLICE() - REPLACE ELEMENTS
console.log("\n14. SPLICE() - REPLACE");

departments.splice(1, 1, "AIML");

console.log("After Replacing:", departments);


// 15. TRADITIONAL FOR LOOP
console.log("\n15. TRADITIONAL FOR LOOP");

let subjectList = ["Java", "JavaScript", "React"];

for (let i = 0; i < subjectList.length; i++) {
    console.log(subjectList[i]);
}


// 16. FOR...OF LOOP
console.log("\n16. FOR...OF LOOP");

for (let subject of subjectList) {
    console.log(subject);
}


// 17. FOREACH()
console.log("\n17. FOREACH()");

subjectList.forEach(function(subject) {
    console.log("Subject:", subject);
});


// 18. MAP() - TRANSFORM ARRAY ELEMENTS
console.log("\n18. MAP()");

let originalMarks = [70, 80, 90];

let updatedMarks = originalMarks.map(mark => mark + 5);

console.log("Original Marks:", originalMarks);
console.log("Updated Marks:", updatedMarks);


// 19. FILTER() - SELECT ELEMENTS
console.log("\n19. FILTER()");

let allMarks = [35, 45, 60, 30, 85];

let passedMarks = allMarks.filter(mark => mark >= 40);

console.log("All Marks:", allMarks);
console.log("Passed Marks:", passedMarks);


// 20. REDUCE() - CALCULATE TOTAL
console.log("\n20. REDUCE()");

let marksForTotal = [80, 90, 70];

let total = marksForTotal.reduce((sum, mark) => sum + mark, 0);

console.log("Total Marks:", total);


// 21. SORT() - ASCENDING ORDER
console.log("\n21. SORT() - ASCENDING");

let numbers = [90, 45, 75, 60];

numbers.sort((a, b) => a - b);

console.log("Ascending Order:", numbers);


// 22. SORT() - DESCENDING ORDER
console.log("\n22. SORT() - DESCENDING");

numbers.sort((a, b) => b - a);

console.log("Descending Order:", numbers);


// 23. REVERSE()
console.log("\n23. REVERSE()");

let values = [10, 20, 30, 40];

values.reverse();

console.log("Reversed Array:", values);


// 24. JOIN()
console.log("\n24. JOIN()");

let programmingLanguages = ["Java", "JavaScript", "Python"];

let languageString = programmingLanguages.join(", ");

console.log("Languages:", languageString);


// 25. ARRAY OF OBJECTS
console.log("\n25. ARRAY OF OBJECTS");

let studentRecords = [
    { id: 101, name: "Ananya", marks: 85 },
    { id: 102, name: "Rahul", marks: 35 },
    { id: 103, name: "Priya", marks: 90 },
    { id: 104, name: "Kiran", marks: 65 }
];

console.log(studentRecords);


// 26. ACCESSING OBJECT PROPERTIES
console.log("\n26. ACCESSING OBJECT PROPERTIES");

console.log("First Student:", studentRecords[0].name);
console.log("Second Student Marks:", studentRecords[1].marks);


// 27. FILTER() WITH ARRAY OF OBJECTS
console.log("\n27. FILTER() WITH ARRAY OF OBJECTS");

let passedStudentRecords = studentRecords.filter(
    student => student.marks >= 40
);

console.log("Passed Students:", passedStudentRecords);


// 28. MAP() WITH ARRAY OF OBJECTS
console.log("\n28. MAP() WITH ARRAY OF OBJECTS");

let names = studentRecords.map(student => student.name);

console.log("Student Names:", names);


// 29. FIND() WITH ARRAY OF OBJECTS
console.log("\n29. FIND() WITH ARRAY OF OBJECTS");

let searchedStudent = studentRecords.find(student => student.id === 102);

console.log("Searched Student:", searchedStudent);


// 30. PRACTICAL APPLICATION - STUDENT MANAGEMENT
console.log("\n30. STUDENT MANAGEMENT APPLICATION");

let studentsData = [
    { id: 101, name: "Ananya", marks: 85 },
    { id: 102, name: "Rahul", marks: 35 },
    { id: 103, name: "Priya", marks: 90 },
    { id: 104, name: "Kiran", marks: 65 }
];

// Display all students
console.log("\nAll Students:");

studentsData.forEach(student => {
    console.log(
        "ID:", student.id,
        "Name:", student.name,
        "Marks:", student.marks
    );
});

// Find passed students
let passedStudents = studentsData.filter(
    student => student.marks >= 40
);

console.log("\nPassed Students:", passedStudents);

// Calculate total marks
let totalMarks = studentsData.reduce(
    (total, student) => total + student.marks,
    0
);

// Calculate average marks
let averageMarks = totalMarks / studentsData.length;

// Extract student names
let studentNameList = studentsData.map(student => student.name);

console.log("\nTotal Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("Student Names:", studentNameList);