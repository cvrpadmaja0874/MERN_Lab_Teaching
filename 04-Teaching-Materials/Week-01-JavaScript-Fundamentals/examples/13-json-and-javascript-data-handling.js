// ======================================================
// Topic 13: JSON and JavaScript Data Handling
// MERN Stack Development Laboratory
// ======================================================


// ------------------------------------------------------
// 1. Creating a JavaScript Object
// ------------------------------------------------------

console.log("\n1. CREATING A JAVASCRIPT OBJECT");

const student = {
    rollNumber: 101,
    name: "Rahul",
    department: "CSE",
    marks: 85,
    passed: true
};

console.log(student);
console.log("Student Name:", student.name);
console.log("Department:", student.department);


// ------------------------------------------------------
// 2. Converting JavaScript Object into JSON
// ------------------------------------------------------

console.log("\n2. CONVERTING JAVASCRIPT OBJECT INTO JSON");

const jsonData = JSON.stringify(student);

console.log("JSON Data:");
console.log(jsonData);

console.log("Data Type:", typeof jsonData);


// ------------------------------------------------------
// 3. Pretty Printing JSON
// ------------------------------------------------------

console.log("\n3. PRETTY PRINTING JSON");

const formattedJSON = JSON.stringify(student, null, 4);

console.log(formattedJSON);


// ------------------------------------------------------
// 4. Converting JSON into JavaScript Object
// ------------------------------------------------------

console.log("\n4. CONVERTING JSON INTO JAVASCRIPT OBJECT");

const receivedStudent = JSON.parse(jsonData);

console.log("Received Student:", receivedStudent);
console.log("Student Name:", receivedStudent.name);
console.log("Student Marks:", receivedStudent.marks);


// ------------------------------------------------------
// 5. Creating an Array of Student Objects
// ------------------------------------------------------

console.log("\n5. ARRAY OF STUDENT OBJECTS");

const students = [
    {
        rollNumber: 101,
        name: "Rahul",
        department: "CSE",
        marks: 85
    },
    {
        rollNumber: 102,
        name: "Anjali",
        department: "ECE",
        marks: 92
    },
    {
        rollNumber: 103,
        name: "Kiran",
        department: "CSE",
        marks: 35
    },
    {
        rollNumber: 104,
        name: "Sneha",
        department: "IT",
        marks: 76
    },
    {
        rollNumber: 105,
        name: "Arjun",
        department: "CSE",
        marks: 45
    }
];

console.log(students);


// ------------------------------------------------------
// 6. Converting Student Array into JSON
// ------------------------------------------------------

console.log("\n6. CONVERTING STUDENT ARRAY INTO JSON");

const studentsJSON = JSON.stringify(students, null, 4);

console.log(studentsJSON);


// ------------------------------------------------------
// 7. Parsing JSON Array
// ------------------------------------------------------

console.log("\n7. PARSING JSON ARRAY");

const parsedStudents = JSON.parse(studentsJSON);

console.log("Parsed Student Records:");

parsedStudents.forEach(student => {
    console.log(
        student.rollNumber,
        student.name,
        student.department,
        student.marks
    );
});


// ------------------------------------------------------
// 8. Extracting Student Names Using map()
// ------------------------------------------------------

console.log("\n8. EXTRACTING STUDENT NAMES");

const studentNames = parsedStudents.map(student => student.name);

console.log(studentNames);


// ------------------------------------------------------
// 9. Filtering Students Who Passed
// ------------------------------------------------------

console.log("\n9. FILTERING STUDENTS WHO PASSED");

const passedStudentRecords = parsedStudents.filter(
    student => student.marks >= 40
);

console.log(passedStudentRecords);


// ------------------------------------------------------
// 10. Finding a Student Using find()
// ------------------------------------------------------

console.log("\n10. FINDING A STUDENT");

const foundStudent = parsedStudents.find(
    student => student.rollNumber === 103
);

console.log("Found Student:", foundStudent);


// ------------------------------------------------------
// 11. Calculating Total and Average Marks
// ------------------------------------------------------

console.log("\n11. CALCULATING TOTAL AND AVERAGE MARKS");

const totalMarks = parsedStudents.reduce(
    (total, student) => total + student.marks,
    0
);

const averageMarks = totalMarks / parsedStudents.length;

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);


// ------------------------------------------------------
// 12. Handling Invalid JSON
// ------------------------------------------------------

console.log("\n12. HANDLING INVALID JSON");

const invalidJSON = '{"name":"Rahul",}';

try {
    const invalidData = JSON.parse(invalidJSON);
    console.log(invalidData);
} catch (error) {
    console.log("Error: Invalid JSON data.");
    console.log("Error Type:", error.name);
}


// ------------------------------------------------------
// 13. Converting an Employee Object into JSON
// ------------------------------------------------------

console.log("\n13. EMPLOYEE DATA USING JSON");

const employee = {
    employeeId: 501,
    name: "Priya",
    designation: "Software Developer",
    salary: 45000
};

const employeeJSON = JSON.stringify(employee);

console.log("Employee JSON:", employeeJSON);

const parsedEmployee = JSON.parse(employeeJSON);

console.log("Employee Name:", parsedEmployee.name);
console.log("Employee Salary:", parsedEmployee.salary);


// ------------------------------------------------------
// 14. Creating a JSON API Response
// ------------------------------------------------------

console.log("\n14. SIMULATING A JSON API RESPONSE");

const apiResponse = {
    success: true,
    message: "Student records retrieved successfully",
    data: parsedStudents
};

const apiResponseJSON = JSON.stringify(apiResponse, null, 4);

console.log("API Response:");
console.log(apiResponseJSON);


// ------------------------------------------------------
// 15. Accessing Data from the API Response
// ------------------------------------------------------

console.log("\n15. ACCESSING DATA FROM API RESPONSE");

const receivedResponse = JSON.parse(apiResponseJSON);

console.log("Success:", receivedResponse.success);
console.log("Message:", receivedResponse.message);

console.log("Student Records:");

receivedResponse.data.forEach(student => {
    console.log(`${student.rollNumber} - ${student.name}`);
});


// ------------------------------------------------------
// END OF TOPIC 13
// ------------------------------------------------------

console.log("\nTopic 13 completed successfully.");
