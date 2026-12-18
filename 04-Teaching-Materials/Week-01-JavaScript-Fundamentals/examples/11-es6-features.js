
// Topic 11: JavaScript ES6+ Features
// File: 11-es6-features.js

console.log("===== 1. Array Destructuring =====");

const student = ["Ananya", 20, "CSE"];

const [name, age, course] = student;

console.log("Name:", name);
console.log("Age:", age);
console.log("Course:", course);


console.log("\n===== 2. Skipping Array Elements =====");

const marks = [85, 90, 78];

const [first, , third] = marks;

console.log("First Mark:", first);
console.log("Third Mark:", third);


console.log("\n===== 3. Default Values in Array Destructuring =====");

const studentDetails = ["Rahul"];

const [studentName, studentCourse = "CSE"] = studentDetails;

console.log("Student Name:", studentName);
console.log("Course:", studentCourse);


console.log("\n===== 4. Swapping Variables =====");

let a = 10;
let b = 20;

console.log("Before Swapping:", a, b);

[a, b] = [b, a];

console.log("After Swapping:", a, b);


console.log("\n===== 5. Object Destructuring =====");

const studentRecord = {
    id: 101,
    name: "Priya",
    course: "ECE",
    marks: 88
};

const { id, name: recordName, course: branch, marks: score } = studentRecord;

console.log("ID:", id);
console.log("Name:", recordName);
console.log("Course:", branch);
console.log("Marks:", score);


console.log("\n===== 6. Default Values in Object Destructuring =====");

const employee = {
    employeeId: 201,
    name: "Kiran"
};

const { employeeId, department = "IT" } = employee;

console.log("Employee ID:", employeeId);
console.log("Department:", department);


console.log("\n===== 7. Nested Object Destructuring =====");

const studentProfile = {
    name: "Meghana",
    address: {
        city: "Hyderabad",
        state: "Telangana"
    }
};

const {
    address: { city, state }
} = studentProfile;

console.log("City:", city);
console.log("State:", state);


console.log("\n===== 8. Spread Operator - Copying Arrays =====");

const originalMarks = [80, 85, 90];

const copiedMarks = [...originalMarks];

console.log("Original Marks:", originalMarks);
console.log("Copied Marks:", copiedMarks);


console.log("\n===== 9. Spread Operator - Combining Arrays =====");

const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express"];

const technologies = [...frontend, ...backend];

console.log("Frontend:", frontend);
console.log("Backend:", backend);
console.log("Combined Technologies:", technologies);


console.log("\n===== 10. Spread Operator - Updating Arrays =====");

const subjects = ["Java", "Python"];

const updatedSubjects = [...subjects, "JavaScript"];

console.log("Original Subjects:", subjects);
console.log("Updated Subjects:", updatedSubjects);


console.log("\n===== 11. Spread Operator - Copying Objects =====");

const originalStudent = {
    id: 101,
    name: "Ananya",
    course: "CSE"
};

const copiedStudent = { ...originalStudent };

console.log("Original Student:", originalStudent);
console.log("Copied Student:", copiedStudent);


console.log("\n===== 12. Spread Operator - Updating Objects =====");

const updatedStudent = {
    ...originalStudent,
    course: "IT",
    marks: 95
};

console.log("Original Student:", originalStudent);
console.log("Updated Student:", updatedStudent);


console.log("\n===== 13. Rest Parameters =====");

function displayMarks(...values) {
    console.log("Marks:", values);
}

displayMarks(80, 85, 90);


console.log("\n===== 14. Rest Parameters with Other Parameters =====");

function calculateTotal(studentName, ...studentMarks) {
    let total = 0;

    for (let mark of studentMarks) {
        total += mark;
    }

    console.log("Student:", studentName);
    console.log("Total Marks:", total);
}

calculateTotal("Rahul", 80, 85, 90);


console.log("\n===== 15. Calculating Average Using Rest Parameters =====");

function calculateAverage(...values) {
    if (values.length === 0) {
        return 0;
    }

    const total = values.reduce((sum, mark) => sum + mark, 0);

    return total / values.length;
}

console.log("Average:", calculateAverage(80, 85, 90));


console.log("\n===== 16. Spread and Rest Together =====");

const subjectMarks = [75, 85, 95];

function findHighestMark(...values) {
    return Math.max(...values);
}

console.log("Highest Mark:", findHighestMark(...subjectMarks));


console.log("\n===== 17. Default Parameters =====");

function displayStudent(name = "Unknown", course = "CSE") {
    console.log("Name:", name);
    console.log("Course:", course);
}

displayStudent("Ananya", "CSE");
displayStudent("Rahul");
displayStudent();


console.log("\n===== 18. Enhanced Object Literals =====");

const employeeName = "Arjun";
const employeeSalary = 45000;

const employeeDetails = {
    employeeName,
    employeeSalary,

    displayDetails() {
        console.log("Employee Name:", this.employeeName);
        console.log("Salary:", this.employeeSalary);
    }
};

employeeDetails.displayDetails();


console.log("\n===== 19. Computed Property Names =====");

const propertyName = "marks";

const dynamicStudent = {
    name: "Priya",
    [propertyName]: 92
};

console.log("Dynamic Student Object:", dynamicStudent);


console.log("\n===== 20. Student Record Management Example =====");

const studentData = {
    id: 101,
    name: "Ananya",
    course: "CSE",
    marks: [85, 90, 88]
};

// Object destructuring
const {
    id: studentId,
    name: studentFullName,
    course: studentBranch,
    marks: studentMarks
} = studentData;

console.log("Student ID:", studentId);
console.log("Student Name:", studentFullName);
console.log("Course:", studentBranch);

// Rest parameter and spread operator
function calculateStudentTotal(...values) {
    return values.reduce((total, mark) => total + mark, 0);
}

const totalMarks = calculateStudentTotal(...studentMarks);

console.log("Total Marks:", totalMarks);

// Create updated student record
const updatedStudentData = {
    ...studentData,
    marks: [...studentMarks, 92]
};

console.log("Original Record:", studentData);
console.log("Updated Record:", updatedStudentData);


console.log("\n===== End of ES6+ Features Demonstration =====");