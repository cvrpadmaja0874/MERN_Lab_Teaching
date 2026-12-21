# Topic 12: Callbacks and Higher-Order Functions – Exercises

## Learning Objective

These exercises help you understand and practise:

1. Callback functions.
2. Higher-order functions.
3. Passing functions as arguments.
4. Returning functions from other functions.
5. Using callbacks with array methods.
6. Synchronous and asynchronous callbacks.
7. Processing student records using higher-order functions.

---

## Exercise 1: Basic Callback Function

Write a JavaScript program that defines a function named `displayMessage()`.

1. The function should accept a message and a callback function as arguments.
2. Display the message.
3. Invoke the callback function to display `Message displayed successfully`.

**Expected concept:** Passing a function as an argument.

## Exercise 2: Student Information Using a Callback

Create a function named `displayStudent()` that accepts:

- Student name
- Roll number
- Callback function

The function should display the student details and then invoke the callback.

The callback should display:

`Student information displayed successfully.`

## Exercise 3: Calculator Using Higher-Order Functions

Create a function named `calculate()` that accepts two numbers and a callback function.

Write separate callback functions for:

1. Addition
2. Subtraction
3. Multiplication
4. Division

Pass each operation to `calculate()` and display the result.

**Example:**

```javascript
calculate(20, 10, addition);
calculate(20, 10, subtraction);
```

## Exercise 4: Function Returning Another Function

Write a function named `createMultiplier()` that accepts a number and returns another function.

The returned function should accept a second number and multiply both numbers.

**Example:**

```javascript
const double = createMultiplier(2);

console.log(double(5));  // 10
console.log(double(8));  // 16
```

Also create a function that returns a function for tripling a number.

## Exercise 5: Process Student Marks Using forEach()

Create an array containing five student marks.

Use `forEach()` to:

1. Display every student's marks.
2. Display the marks with their corresponding index.
3. Calculate and display the total marks using an appropriate approach.

## Exercise 6: Student Result Processing Using map()

Create an array of student objects containing:

- Roll number
- Name
- Marks

Use `map()` to create a new array containing each student's name and result status.

Use the following condition:

- Marks greater than or equal to 40: `Pass`
- Marks below 40: `Fail`

Display the original array and the newly created array.

## Exercise 7: Filter Students Using filter()

Create an array of student objects containing roll number, name and marks.

Use `filter()` to:

1. Select students who passed.
2. Select students who scored 75 or above.
3. Select students whose marks are below 40.

Display the results separately.

## Exercise 8: Find a Student Using find()

Create an array of student objects.

Use `find()` to:

1. Find a student using the roll number.
2. Find the first student who scored more than 90.
3. Display an appropriate message when no matching student is found.

## Exercise 9: Calculate Average Marks Using reduce()

Create an array containing the marks of six students.

Use `reduce()` to calculate:

1. Total marks.
2. Average marks.
3. Highest marks.

Display all three results.

## Exercise 10: Employee Salary Processing

Create an array of employee objects containing employee ID, name and salary.

Use higher-order functions to:

1. Display all employee names using `forEach()`.
2. Create a new array containing employee names and salaries using `map()`.
3. Filter employees whose salary is greater than ₹40,000.
4. Find an employee using employee ID.
5. Calculate the total salary using `reduce()`.

## Exercise 11: Synchronous Callback

Write a program with two functions:

- `getStudentDetails()`
- `displayStudentDetails()`

The first function should accept a callback and invoke it after preparing student details.

Demonstrate that the callback executes before the next statement in the normal synchronous execution flow.

## Exercise 12: Asynchronous Callback

Write a JavaScript program that uses `setTimeout()` to simulate fetching student details.

1. Display `Fetching student details...`.
2. Use `setTimeout()` to simulate a delay of two seconds.
3. After the delay, display the student details using a callback.
4. Display `Request initiated.` immediately after scheduling the callback.

Observe the order of output.

## Exercise 13: Callback Chaining

Create three functions:

1. `getStudent()`
2. `getStudentMarks()`
3. `displayResult()`

Use callbacks and `setTimeout()` to simulate the following sequence:

1. Retrieve student information.
2. Retrieve the student's marks.
3. Calculate and display the result.

Ensure that each operation starts only after the previous operation completes.

## Exercise 14: Student Management Using Higher-Order Functions

Create an array of at least five student records.

Each record should contain:

- Roll number
- Name
- Department
- Marks

Perform the following operations:

1. Use `forEach()` to display all student records.
2. Use `map()` to create an array containing only student names.
3. Use `filter()` to select students who passed.
4. Use `find()` to locate a student using roll number.
5. Use `reduce()` to calculate the total marks.
6. Calculate the average marks.
7. Use `filter()` to select students belonging to the CSE department.
8. Use `map()` to create a new array containing student names and their result status.

---

## Challenge Exercise: Student Performance Analysis

Develop a small student performance analysis program using higher-order functions.

Create an array of at least eight student objects with the following properties:

- Roll number
- Name
- Department
- Marks

Perform these operations:

1. Identify students who passed.
2. Identify students who scored 80 or above.
3. Find the student with the highest marks.
4. Calculate the class average.
5. Count the number of students who passed.
6. Calculate the pass percentage.
7. Create a new array containing each student's name, marks and grade.

Use the following grading criteria:

| Marks | Grade |
|---|---|
| 90 and above | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| 40–59 | E |
| Below 40 | F |

Use `map()`, `filter()`, `find()` and `reduce()` wherever appropriate.

---

## Important Practice Points

1. A callback is a function passed as an argument to another function.
2. A higher-order function accepts a function as an argument, returns a function, or both.
3. `forEach()` is used to execute a function for each array element.
4. `map()` creates a new array by transforming elements.
5. `filter()` creates a new array containing elements that satisfy a condition.
6. `find()` returns the first matching element.
7. `reduce()` combines array elements into a single accumulated result.
8. Callbacks can be synchronous or asynchronous.
9. `setTimeout()` is commonly used to demonstrate asynchronous execution.

**Submission:** Save your solutions in a separate JavaScript file for each exercise or organize them with clear exercise-number headings in a single file.