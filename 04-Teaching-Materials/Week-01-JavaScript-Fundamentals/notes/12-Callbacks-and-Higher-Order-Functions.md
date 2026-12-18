# Topic 12: JavaScript Callbacks and Higher-Order Functions

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand the concept of callback functions.
2. Pass functions as arguments to other functions.
3. Define and use higher-order functions.
4. Understand the relationship between callbacks and higher-order functions.
5. Implement callbacks using function declarations and arrow functions.
6. Use callbacks in array operations.
7. Understand synchronous and asynchronous callbacks.
8. Apply callbacks in practical JavaScript applications.

## 2. Introduction to Callback Functions

A callback is a function passed as an argument to another function and executed by that function.

JavaScript treats functions as first-class objects. This means functions can be:

1. Assigned to variables.
2. Passed as arguments to other functions.
3. Returned from other functions.

These capabilities make callback functions possible.

### 2.1 Basic Callback Example

```javascript
function displayMessage() {
    console.log("Welcome to JavaScript");
}

function executeFunction(callback) {
    callback();
}

executeFunction(displayMessage);
```

Output:

```text
Welcome to JavaScript
```

Explanation:

1. `displayMessage()` is a function.
2. `executeFunction()` accepts a function as an argument.
3. `displayMessage` is passed without parentheses.
4. Inside `executeFunction()`, `callback()` invokes the received function.

**Important:** Passing `displayMessage` passes the function itself. Passing `displayMessage()` executes the function immediately and passes its return value.

## 3. Callback Using Anonymous Functions

A callback can also be defined directly while calling another function.

```javascript
function calculateResult(marks, callback) {
    const result = marks >= 40 ? "Pass" : "Fail";

    callback(result);
}

calculateResult(85, function (result) {
    console.log("Student Result:", result);
});
```

Output:

```text
Student Result: Pass
```

Here, an anonymous function is passed as the callback.

## 4. Callback Using Arrow Functions

Arrow functions can also be used as callbacks.

```javascript
function calculateResult(marks, callback) {
    const result = marks >= 40 ? "Pass" : "Fail";

    callback(result);
}

calculateResult(35, (result) => {
    console.log("Student Result:", result);
});
```

Output:

```text
Student Result: Fail
```

Arrow functions provide a concise way to write callback functions.

## 5. Higher-Order Functions

A higher-order function is a function that does at least one of the following:

1. Accepts another function as an argument.
2. Returns a function as its result.

A function that accepts a callback is an example of a higher-order function.

Example:

```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, multiply));
```

Output:

```text
15
50
```

In this example:

- `calculate()` is a higher-order function.
- `add()` and `multiply()` are callback functions when passed to `calculate()`.

## 6. Returning Functions from Higher-Order Functions

A function can return another function.

Example:

```javascript
function createGreeting(greeting) {
    return function (name) {
        console.log(`${greeting}, ${name}!`);
    };
}

const sayHello = createGreeting("Hello");

sayHello("Ananya");
sayHello("Rahul");
```

Output:

```text
Hello, Ananya!
Hello, Rahul!
```

Here, `createGreeting()` returns a function that can be called later.

This is also an introduction to closures, which we will study separately if required.

## 7. Callback Functions in Array Methods

JavaScript provides several array methods that accept callback functions.

These methods are frequently used when processing records in MERN applications.

### 7.1 forEach()

The `forEach()` method executes a callback function once for each array element.

Example:

```javascript
const students = ["Ananya", "Rahul", "Priya"];

students.forEach(function (student) {
    console.log(student);
});
```

Using an arrow function:

```javascript
students.forEach((student) => {
    console.log(student);
});
```

### 7.2 map()

The `map()` method creates a new array by applying a callback function to every element.

Example:

```javascript
const marks = [80, 85, 90];

const updatedMarks = marks.map((mark) => mark + 5);

console.log(updatedMarks);
```

Output:

```text
[ 85, 90, 95 ]
```

The original array remains unchanged.

### 7.3 filter()

The `filter()` method creates a new array containing elements that satisfy a condition.

Example:

```javascript
const marks = [35, 45, 78, 90, 30];

const passedMarks = marks.filter((mark) => mark >= 40);

console.log(passedMarks);
```

Output:

```text
[ 45, 78, 90 ]
```

### 7.4 find()

The `find()` method returns the first element that satisfies a condition.

Example:

```javascript
const students = [
    { id: 1, name: "Ananya", marks: 85 },
    { id: 2, name: "Rahul", marks: 35 },
    { id: 3, name: "Priya", marks: 90 }
];

const student = students.find((student) => student.marks >= 80);

console.log(student);
```

Output:

```text
{ id: 1, name: 'Ananya', marks: 85 }
```

### 7.5 reduce()

The `reduce()` method processes array elements and combines them into a single result.

Example:

```javascript
const marks = [80, 85, 90];

const total = marks.reduce((sum, mark) => sum + mark, 0);

console.log("Total Marks:", total);
```

Output:

```text
Total Marks: 255
```

## 8. Synchronous Callbacks

A synchronous callback executes immediately as part of the current operation.

Example:

```javascript
function processStudent(callback) {
    console.log("Processing student record");

    callback();

    console.log("Processing completed");
}

processStudent(() => {
    console.log("Student record displayed");
});
```

Output:

```text
Processing student record
Student record displayed
Processing completed
```

The callback executes before the next statement in `processStudent()`.

## 9. Asynchronous Callbacks

An asynchronous callback executes later, after an asynchronous operation completes.

JavaScript commonly uses asynchronous callbacks for:

1. Timers.
2. File operations in Node.js.
3. Network requests.
4. Event handling.

Example using `setTimeout()`:

```javascript
console.log("Program started");

setTimeout(() => {
    console.log("Student data received");
}, 2000);

console.log("Program continues");
```

Output:

```text
Program started
Program continues
Student data received
```

The callback passed to `setTimeout()` executes after the specified delay.

The delay specifies a minimum waiting time, not an exact execution time.

## 10. Callback Hell

Callback hell occurs when multiple nested callbacks make code difficult to read and maintain.

Example:

```javascript
function getStudent(callback) {
    setTimeout(() => {
        console.log("Student details received");

        callback();
    }, 1000);
}

function getMarks(callback) {
    setTimeout(() => {
        console.log("Student marks received");

        callback();
    }, 1000);
}

function displayResult() {
    console.log("Student result displayed");
}

getStudent(() => {
    getMarks(() => {
        displayResult();
    });
});
```

As the number of nested asynchronous operations increases, the code becomes difficult to maintain.

Promises and `async/await` provide better ways to manage asynchronous operations. We will study these in a later topic.

## 11. Practical Example: Student Record Processing

Consider an array of student objects.

```javascript
const students = [
    { id: 1, name: "Ananya", marks: 85 },
    { id: 2, name: "Rahul", marks: 35 },
    { id: 3, name: "Priya", marks: 90 },
    { id: 4, name: "Kiran", marks: 65 }
];

// Display all students
students.forEach((student) => {
    console.log(student.name);
});

// Extract student names
const studentNames = students.map((student) => student.name);

console.log("Student Names:", studentNames);

// Find passed students
const passedStudents = students.filter((student) => student.marks >= 40);

console.log("Passed Students:", passedStudents);

// Find a student by ID
const selectedStudent = students.find((student) => student.id === 3);

console.log("Selected Student:", selectedStudent);

// Calculate total marks
const totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

console.log("Total Marks:", totalMarks);
```

This example demonstrates how callback functions simplify student record processing.

## 12. Important Points to Remember

1. A callback is a function passed as an argument to another function.
2. A higher-order function accepts a function or returns a function.
3. Callback functions can be anonymous functions or arrow functions.
4. `forEach()` executes a callback for each array element.
5. `map()` creates a new array by transforming elements.
6. `filter()` creates a new array containing matching elements.
7. `find()` returns the first matching element.
8. `reduce()` combines array elements into a single result.
9. Synchronous callbacks execute during the current operation.
10. Asynchronous callbacks execute later when an asynchronous operation completes.
11. Excessive nested callbacks can lead to callback hell.

## 13. Topics to Practise

1. Pass a function as an argument to another function.
2. Create a calculator using callback functions.
3. Write higher-order functions that return other functions.
4. Process student records using `forEach()`.
5. Extract student names using `map()`.
6. Find passed students using `filter()`.
7. Search for a student using `find()`.
8. Calculate total and average marks using `reduce()`.
9. Demonstrate synchronous and asynchronous callbacks.
10. Observe how nested callbacks affect code readability.