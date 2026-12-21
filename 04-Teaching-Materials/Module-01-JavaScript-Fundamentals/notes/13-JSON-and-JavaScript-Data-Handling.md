# Topic 13: JSON and JavaScript Data Handling

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand JSON and its purpose.
2. Identify the structure and syntax of JSON data.
3. Differentiate between JavaScript objects and JSON.
4. Convert JavaScript objects into JSON strings.
5. Convert JSON strings into JavaScript objects.
6. Work with arrays of JSON data.
7. Handle JSON data in practical application scenarios.

## 2. Introduction to JSON

JSON stands for **JavaScript Object Notation**.

It is a lightweight data-interchange format used to store and exchange data between applications.

JSON is commonly used when:
- Sending data from a frontend application to a backend.
- Receiving data from a backend API.
- Storing structured data.
- Exchanging information between different programming languages.

In a MERN application, React commonly communicates with the Node.js and Express backend using JSON data.

## 3. JSON Structure

JSON represents data using key-value pairs.

Example:

```json
{
    "rollNumber": 101,
    "name": "Rahul",
    "department": "CSE",
    "marks": 85,
    "passed": true
}
```

### 3.1 JSON Data Types

JSON supports the following data types:

| Data Type | Example |
|---|---|
| String | `"Rahul"` |
| Number | `85`, `12.5` |
| Boolean | `true`, `false` |
| Null | `null` |
| Object | `{ "name": "Rahul" }` |
| Array | `[10, 20, 30]` |

### 3.2 JSON Syntax Rules

1. Data is represented as key-value pairs.
2. Keys must be enclosed in double quotes.
3. String values must use double quotes.
4. Numbers must not be enclosed in quotes unless they are intended to be strings.
5. Objects are enclosed in curly braces `{ }`.
6. Arrays are enclosed in square brackets `[ ]`.
7. Commas separate elements, but a trailing comma is not allowed.
8. JSON does not support comments.
9. JSON does not support JavaScript functions or `undefined` values.

Example of valid JSON:

```json
{
    "studentId": 101,
    "studentName": "Anjali",
    "marks": 90
}
```

## 4. JavaScript Objects vs JSON

JavaScript objects and JSON look similar, but they are different.

**JavaScript Object:**

```javascript
const student = {
    rollNumber: 101,
    name: "Anjali",
    displayDetails: function () {
        console.log(this.name);
    }
};
```

**JSON:**

```json
{
    "rollNumber": 101,
    "name": "Anjali"
}
```

Important differences:

| JavaScript Object | JSON |
|---|---|
| Used within JavaScript programs | Used for data exchange and storage |
| Property names may be unquoted | Property names must use double quotes |
| Supports functions | Does not support functions |
| Supports `undefined` values | Does not support `undefined` values |
| Can contain methods | Cannot contain methods |
| Not necessarily a text format | Text-based data format |

## 5. Converting JavaScript Objects into JSON

JavaScript provides the `JSON.stringify()` method to convert a JavaScript value into a JSON string.

**Syntax:**

```javascript
JSON.stringify(value);
```

Example:

```javascript
const student = {
    rollNumber: 101,
    name: "Rahul",
    department: "CSE",
    marks: 85
};

const jsonData = JSON.stringify(student);

console.log(jsonData);
console.log(typeof jsonData);
```

The `typeof` operator displays `string` because the result is a JSON-formatted string.

### 5.1 Pretty Printing JSON

The `JSON.stringify()` method also supports formatting.

```javascript
const jsonData = JSON.stringify(student, null, 4);

console.log(jsonData);
```

The third argument specifies the indentation space.

## 6. Converting JSON into JavaScript Objects

JavaScript provides the `JSON.parse()` method to convert a valid JSON string into a JavaScript value.

**Syntax:**

```javascript
JSON.parse(jsonString);
```

Example:

```javascript
const jsonData = '{"rollNumber":101,"name":"Rahul","marks":85}';

const student = JSON.parse(jsonData);

console.log(student);
console.log(student.name);
console.log(student.marks);
```

The resulting value can be accessed like a normal JavaScript object.

### 6.1 Handling Invalid JSON

If a JSON string is invalid, `JSON.parse()` throws a `SyntaxError`.

Use `try...catch` to handle this situation.

```javascript
const jsonData = '{"name":"Rahul",}';

try {
    const student = JSON.parse(jsonData);
    console.log(student);
} catch (error) {
    console.log("Invalid JSON data.");
}
```

## 7. Working with Arrays of JSON Data

JSON can represent arrays containing multiple objects.

Example:

```json
[
    {
        "rollNumber": 101,
        "name": "Rahul",
        "marks": 85
    },
    {
        "rollNumber": 102,
        "name": "Anjali",
        "marks": 92
    },
    {
        "rollNumber": 103,
        "name": "Kiran",
        "marks": 35
    }
]
```

This structure is useful for representing a collection of student records.

After parsing a JSON string containing this array, JavaScript array methods can be used to process the records.

```javascript
const students = JSON.parse(jsonData);

students.forEach(student => {
    console.log(student.name);
});
```

Other methods such as `map()`, `filter()`, `find()` and `reduce()` can also be used.

## 8. Practical Application: Student Records

Consider a Student Management System that needs to exchange student information.

A JavaScript object can be converted into JSON before sending it to another application.

```javascript
const student = {
    rollNumber: 101,
    name: "Rahul",
    department: "CSE",
    marks: 85
};

const jsonData = JSON.stringify(student);

console.log("JSON Data:");
console.log(jsonData);
```

When JSON data is received, it can be converted back into a JavaScript object.

```javascript
const receivedStudent = JSON.parse(jsonData);

console.log("Student Name:", receivedStudent.name);
console.log("Department:", receivedStudent.department);
```

## 9. JSON in MERN Applications

JSON plays an important role in communication between React and the Express backend.

A typical interaction is:

1. A user enters student details in a React form.
2. React prepares the data as a JavaScript object.
3. The frontend sends the data to an Express API.
4. The backend receives and processes the data.
5. The backend sends a JSON response.
6. React reads the response and updates the user interface.

Example of a JSON response from an API:

```json
{
    "success": true,
    "message": "Student added successfully",
    "data": {
        "rollNumber": 101,
        "name": "Rahul",
        "department": "CSE"
    }
}
```

This is a common response structure in REST APIs.

## 10. Important Points to Remember

1. JSON is a text-based data-interchange format.
2. JSON supports strings, numbers, booleans, null, objects and arrays.
3. JSON property names and string values must use double quotes.
4. `JSON.stringify()` converts a JavaScript value into a JSON string.
5. `JSON.parse()` converts a valid JSON string into a JavaScript value.
6. Invalid JSON causes `JSON.parse()` to throw an error.
7. JSON is widely used in REST API communication.
8. JSON is essential for communication between React and Express applications.

## 11. Exercises

1. Create a JavaScript object representing a student and convert it into a JSON string.
2. Convert a JSON string into a JavaScript object and display its properties.
3. Create a JSON array containing five student records.
4. Parse the JSON array and display all student names using `forEach()`.
5. Use `filter()` to identify students who passed.
6. Use `map()` to create an array containing student names and marks.
7. Use `reduce()` to calculate the total marks of all students.
8. Write a program to handle invalid JSON using `try...catch`.
9. Create an employee object, convert it into JSON and parse it back.
10. Create a JSON response structure containing success status, message and student data.