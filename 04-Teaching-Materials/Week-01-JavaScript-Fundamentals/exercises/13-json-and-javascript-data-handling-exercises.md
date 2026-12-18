# Topic 13: JSON and JavaScript Data Handling – Exercises

## Learning Objectives

These exercises help students practise:

1. Understanding JSON structure and syntax.
2. Converting JavaScript objects into JSON strings.
3. Parsing JSON strings into JavaScript objects.
4. Working with arrays of JSON data.
5. Handling invalid JSON.
6. Processing JSON data using array methods.
7. Creating JSON structures similar to REST API responses.

---

## Exercise 1: Student Object to JSON

Create a JavaScript object representing a student with the following properties:

- Roll number
- Name
- Department
- Marks
- Email

Perform the following operations:

1. Display the JavaScript object.
2. Convert the object into a JSON string using `JSON.stringify()`.
3. Display the JSON string.
4. Display its data type using `typeof`.

## Exercise 2: JSON to JavaScript Object

Create the following JSON string:

```javascript
const studentJSON = '{"rollNumber":101,"name":"Rahul","department":"CSE","marks":85}';
```

Perform the following operations:

1. Convert the JSON string into a JavaScript object using `JSON.parse()`.
2. Display the complete object.
3. Display the student name.
4. Display the department and marks.
5. Display the data type of the parsed result.

## Exercise 3: Pretty Printing JSON

Create an employee object containing:

- Employee ID
- Employee name
- Designation
- Department
- Salary

Perform the following operations:

1. Convert the object into a JSON string.
2. Display the JSON string without formatting.
3. Convert the object into formatted JSON using indentation of four spaces.
4. Compare both outputs.

## Exercise 4: Array of Student Records

Create an array containing five student objects.

Each student should have:

- Roll number
- Name
- Department
- Marks

Perform the following operations:

1. Display all student records.
2. Convert the complete array into a JSON string.
3. Display the JSON string.
4. Parse the JSON string back into a JavaScript array.
5. Display all student names using `forEach()`.

## Exercise 5: Process JSON Data Using map()

Use the student records created in Exercise 4.

Perform the following operations:

1. Convert the student array into JSON.
2. Parse the JSON string.
3. Use `map()` to create a new array containing only student names.
4. Use `map()` to create another array containing student names and marks.
5. Display both arrays.

## Exercise 6: Filter Student Records

Use the student records created in Exercise 4.

After converting the array into JSON and parsing it:

1. Use `filter()` to identify students who passed.
2. Use `filter()` to identify students who scored 75 or above.
3. Use `filter()` to identify students belonging to the CSE department.
4. Display the filtered results.

Assume that a student passes if marks are greater than or equal to 40.

## Exercise 7: Find a Student from JSON Data

Create a JSON string containing at least five student records.

Perform the following operations:

1. Parse the JSON string.
2. Use `find()` to locate a student using roll number.
3. Find the first student who scored more than 90.
4. Display an appropriate message if no matching student is found.

## Exercise 8: Calculate Marks Using reduce()

Create a JSON string containing student records with their marks.

Perform the following operations:

1. Parse the JSON string.
2. Use `reduce()` to calculate total marks.
3. Calculate average marks.
4. Find the number of students.
5. Calculate the pass percentage.

Assume that marks greater than or equal to 40 indicate a pass.

## Exercise 9: Handling Invalid JSON

Write a JavaScript program that attempts to parse the following JSON strings:

```javascript
const json1 = '{"name":"Rahul","marks":85}';

const json2 = '{"name":"Anjali",}';

const json3 = "{name:'Kiran'}";
```

Perform the following operations:

1. Parse each JSON string.
2. Use `try...catch` to handle invalid JSON.
3. Display valid parsed data.
4. Display an appropriate error message for invalid data.

## Exercise 10: Employee Data Using JSON

Create an employee object containing:

- Employee ID
- Name
- Department
- Designation
- Salary

Perform the following operations:

1. Convert the employee object into JSON.
2. Parse the JSON string.
3. Display employee details.
4. Create an array containing at least four employees.
5. Convert the array into JSON and parse it.
6. Use `filter()` to identify employees earning more than ₹40,000.
7. Use `map()` to extract employee names.
8. Use `reduce()` to calculate the total salary.

## Exercise 11: Create a JSON API Response

Create a JavaScript object representing an API response with the following structure:

- `success`: Boolean value
- `message`: Response message
- `data`: Array of student records

Example structure:

```javascript
const apiResponse = {
    success: true,
    message: "Student records retrieved successfully",
    data: [
        {
            rollNumber: 101,
            name: "Rahul",
            marks: 85
        },
        {
            rollNumber: 102,
            name: "Anjali",
            marks: 92
        }
    ]
};
```

Perform the following operations:

1. Convert the response object into a JSON string.
2. Display the formatted JSON.
3. Parse the JSON string.
4. Display the success status and message.
5. Display all student names from the response data.

## Exercise 12: Student Management System Using JSON

Develop a small Student Management System using JSON data.

Create an array of at least six student records with the following properties:

- Roll number
- Name
- Department
- Marks
- Email

Perform the following operations:

1. Convert the student array into a JSON string.
2. Parse the JSON string.
3. Display all student records.
4. Search for a student using roll number.
5. Display students who passed.
6. Display students belonging to the CSE department.
7. Calculate the average marks.
8. Create a new array containing student names and their result status.
9. Create a JSON response containing the student records and a success message.

---

## Challenge Exercise: Simulating a REST API Response

Develop a JavaScript program that simulates the response received from a Student Management API.

Create a JSON string representing the following structure:

```javascript
{
    "success": true,
    "message": "Student records retrieved successfully",
    "data": [
        {
            "rollNumber": 101,
            "name": "Rahul",
            "department": "CSE",
            "marks": 85
        },
        {
            "rollNumber": 102,
            "name": "Anjali",
            "department": "ECE",
            "marks": 92
        },
        {
            "rollNumber": 103,
            "name": "Kiran",
            "department": "CSE",
            "marks": 35
        }
    ]
}
```

Perform the following operations:

1. Parse the JSON string.
2. Verify the success status.
3. Display the response message.
4. Display all student records.
5. Filter students who passed.
6. Find the student with the highest marks.
7. Calculate the average marks.
8. Create a new array containing student names and result status.
9. Convert the processed data into a JSON string.
10. Display the final JSON response.

---

## Important Practice Points

1. JSON is a text-based data-interchange format.
2. `JSON.stringify()` converts JavaScript values into JSON strings.
3. `JSON.parse()` converts valid JSON strings into JavaScript values.
4. JSON property names and string values must use double quotes.
5. JSON does not support functions, `undefined`, or comments.
6. Parsed JSON arrays can be processed using `forEach()`, `map()`, `filter()`, `find()` and `reduce()`.
7. Invalid JSON should be handled using `try...catch`.
8. JSON is widely used for communication between frontend and backend applications.

**Submission:** Save your solutions in a JavaScript file named `13-json-exercises.js`, or organize them in separate files using clear exercise-number headings.