
/*
    Topic 15: Fetch API and HTTP Requests

    Concepts Covered:
    1. Introduction to Fetch API
    2. GET request
    3. Response object
    4. Handling HTTP errors
    5. Using Fetch with async/await
    6. POST request
    7. Sending JSON data
    8. Handling network errors
    9. Processing Indian student records

    Run:
    node 15-fetch-api-and-http-requests.js

    Note:
    An active internet connection is required.
*/


// --------------------------------------------------
// 1. Introduction to Fetch API
// --------------------------------------------------

console.log("\n1. INTRODUCTION TO FETCH API");

console.log("Fetch API is used to communicate with servers.");
console.log("It supports HTTP methods such as GET and POST.");


// --------------------------------------------------
// 2. Making a GET Request
// --------------------------------------------------

async function getUsers() {

    console.log("\n2. GET REQUEST");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const users = await response.json();

        console.log("Users retrieved successfully.");
        console.log(users);

    } catch (error) {

        console.log("Error:", error.message);

    }
}


// --------------------------------------------------
// 3. Understanding the Response Object
// --------------------------------------------------

async function getResponseDetails() {

    console.log("\n3. RESPONSE OBJECT");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        console.log("Status Code:", response.status);
        console.log("Status Text:", response.statusText);
        console.log("Request Successful:", response.ok);
        console.log("Response URL:", response.url);

        const data = await response.json();

        console.log("Number of Records:", data.length);

    } catch (error) {

        console.log("Error:", error.message);

    }
}


// --------------------------------------------------
// 4. Handling HTTP Errors
// --------------------------------------------------

async function handleHttpErrors() {

    console.log("\n4. HANDLING HTTP ERRORS");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/999"
        );

        if (!response.ok) {

            throw new Error(
                "HTTP Error: " + response.status
            );

        }

        const user = await response.json();

        console.log(user);

    } catch (error) {

        console.log("Request Failed:", error.message);

    }
}


// --------------------------------------------------
// 5. Using Fetch with async/await
// --------------------------------------------------

async function getUserDetails() {

    console.log("\n5. FETCH WITH ASYNC/AWAIT");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {

            throw new Error(
                "Unable to retrieve user details."
            );

        }

        const user = await response.json();

        console.log("User ID:", user.id);
        console.log("Name:", user.name);
        console.log("Email:", user.email);
        console.log("City:", user.address.city);

    } catch (error) {

        console.log("Error:", error.message);

    }
}


// --------------------------------------------------
// 6. Making a POST Request
// --------------------------------------------------

async function addStudent() {

    console.log("\n6. POST REQUEST");

    const student = {

        name: "Arjun Reddy",
        email: "arjun.reddy@example.com",
        course: "CSE"

    };

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users",
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(student)

            }
        );

        if (!response.ok) {

            throw new Error(
                "Unable to add student. Status: " + response.status
            );

        }

        const result = await response.json();

        console.log("Student submitted successfully.");
        console.log("Server Response:", result);

    } catch (error) {

        console.log("Error:", error.message);

    }
}


// --------------------------------------------------
// 7. Handling Network Errors
// --------------------------------------------------

async function handleNetworkError() {

    console.log("\n7. HANDLING NETWORK ERRORS");

    try {

        const response = await fetch(
            "https://invalid-domain-example-12345.com"
        );

        if (!response.ok) {

            throw new Error(
                "HTTP Error: " + response.status
            );

        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log("Network Request Failed:", error.message);

    }
}


// --------------------------------------------------
// 8. Processing Indian Student Records
// --------------------------------------------------

async function processStudentRecords() {

    console.log("\n8. PROCESSING INDIAN STUDENT RECORDS");

    // Sample Indian student records

    const students = [

        {
            id: 1,
            name: "Aarav Sharma",
            gender: "Male",
            email: "aarav.sharma@example.com",
            course: "CSE"
        },

        {
            id: 2,
            name: "Ananya Reddy",
            gender: "Female",
            email: "ananya.reddy@example.com",
            course: "IT"
        },

        {
            id: 3,
            name: "Rahul Kumar",
            gender: "Male",
            email: "rahul.kumar@example.com",
            course: "ECE"
        },

        {
            id: 4,
            name: "Priya Nair",
            gender: "Female",
            email: "priya.nair@example.com",
            course: "CSE"
        },

        {
            id: 5,
            name: "Arjun Patel",
            gender: "Male",
            email: "arjun.patel@example.com",
            course: "EEE"
        },

        {
            id: 6,
            name: "Sneha Verma",
            gender: "Female",
            email: "sneha.verma@example.com",
            course: "IT"
        },

        {
            id: 7,
            name: "Vikram Rao",
            gender: "Male",
            email: "vikram.rao@example.com",
            course: "CSE"
        },

        {
            id: 8,
            name: "Kavya Iyer",
            gender: "Female",
            email: "kavya.iyer@example.com",
            course: "ECE"
        },

        {
            id: 9,
            name: "Rohan Gupta",
            gender: "Male",
            email: "rohan.gupta@example.com",
            course: "IT"
        },

        {
            id: 10,
            name: "Divya Krishnan",
            gender: "Female",
            email: "divya.krishnan@example.com",
            course: "CSE"
        }

    ];


    // Display all student names

    console.log("\nStudent Names:");

    students.forEach(student => {

        console.log(student.name);

    });


    // Display student email addresses

    console.log("\nStudent Email Addresses:");

    students.forEach(student => {

        console.log(student.email);

    });


    // Filter male students

    const maleStudents = students.filter(student => {

        return student.gender === "Male";

    });

    console.log("\nMale Students:");

    maleStudents.forEach(student => {

        console.log(student.name);

    });


    // Filter female students

    const femaleStudents = students.filter(student => {

        return student.gender === "Female";

    });

    console.log("\nFemale Students:");

    femaleStudents.forEach(student => {

        console.log(student.name);

    });


    // Filter students whose names contain the letter 'a'

    const filteredStudents = students.filter(student => {

        return student.name.toLowerCase().includes("a");

    });

    console.log("\nStudents with letter 'a' in their names:");

    filteredStudents.forEach(student => {

        console.log(student.name);

    });


    // Count total students

    console.log("\nTotal Students:", students.length);

    console.log("Male Students:", maleStudents.length);

    console.log("Female Students:", femaleStudents.length);

}


// --------------------------------------------------
// 9. Running All Examples
// --------------------------------------------------

async function runExamples() {

    await getUsers();

    await getResponseDetails();

    await handleHttpErrors();

    await getUserDetails();

    await addStudent();

    await handleNetworkError();

    await processStudentRecords();

    console.log("\nAll Fetch API examples completed.");

}

runExamples();
