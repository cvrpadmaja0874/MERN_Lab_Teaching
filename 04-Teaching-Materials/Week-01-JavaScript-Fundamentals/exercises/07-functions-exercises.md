# Topic 7: JavaScript Functions – Exercises

## Objective

Practise creating and using JavaScript functions to perform reusable operations, process data, and implement functionality related to Student and Employee Management Systems.

## Exercise 1: Basic Function

Write a function named `displayWelcome()` that displays the following message:

```text
Welcome to MERN Stack Development!
```

Call the function three times.

## Exercise 2: Function with Parameters

Write a function named `displayStudent()` that accepts two parameters:

- Student name
- Department

Display the details using the function.

Call the function with details of three different students.

## Exercise 3: Function with Return Value

Write a function named `calculateSquare()` that accepts a number and returns its square.

Call the function with different numbers and display the results.

## Exercise 4: Addition of Two Numbers

Write a function named `addNumbers()` that accepts two numbers and returns their sum.

Display the returned result.

## Exercise 5: Function to Calculate Student Average

Write a function named `calculateAverage()` that accepts marks in five subjects and returns the average.

Display the average marks of a student.

## Exercise 6: Function Declaration and Hoisting

Write a program that:

1. Declares a function named `displayCollege()`.
2. Calls the function before its definition.
3. Displays the college name inside the function.

Observe the output and explain why the function call works before its declaration.

## Exercise 7: Function Expression

Write a function expression named `calculateArea` that calculates the area of a rectangle.

The function should accept length and breadth as parameters and return the area.

Display the result.

## Exercise 8: Arrow Functions

Convert the following operations into arrow functions:

1. Addition of two numbers.
2. Multiplication of two numbers.
3. Finding the square of a number.
4. Checking whether a number is even or odd.

Display the results of each operation.

## Exercise 9: Default Parameters

Write a function named `displayEmployee()` that accepts:

- Employee name
- Department (default value: `"IT"`)
- Designation (default value: `"Developer"`)

Call the function with:

1. All three arguments.
2. Only the employee name.
3. Employee name and department.

Observe how default parameters work.

## Exercise 10: Global and Local Scope

Write a program that:

1. Declares a global variable `collegeName`.
2. Creates a function named `displayDetails()`.
3. Declares a local variable `studentName` inside the function.
4. Displays both variables inside the function.
5. Attempts to access `studentName` outside the function.

Observe the error and explain the difference between global and local scope.

## Exercise 11: Block Scope

Write a function named `checkEligibility()`.

Inside the function:

1. Declare a variable `age` using `let`.
2. Create an `if` block to check whether age is greater than or equal to 18.
3. Declare a variable `message` inside the `if` block.
4. Display the message inside the block.
5. Try accessing `message` outside the block.

Observe the result and explain block scope.

## Exercise 12: Student Result Processing

Write separate functions to perform the following operations:

1. `displayStudent()` – display student name and roll number.
2. `calculateTotal()` – calculate the total marks in three subjects.
3. `calculateAverage()` – calculate the average marks.
4. `checkResult()` – return Pass if average is greater than or equal to 40; otherwise return Fail.

Call all functions and display the complete student result.

## Exercise 13: Employee Salary Processing

Write a function named `calculateSalary()` that accepts:

- Basic salary
- Allowance
- Deduction

Calculate and return the final salary using:

**Final Salary = Basic Salary + Allowance − Deduction**

Call the function for three employees and display their final salaries.

## Exercise 14: Function to Find the Largest Number

Write a function named `findLargest()` that accepts three numbers and returns the largest number.

Test the function with different sets of values.

## Exercise 15: Function to Check Even or Odd

Write a function named `checkEvenOdd()` that accepts a number.

The function should return:

- `"Even"` if the number is divisible by 2.
- `"Odd"` otherwise.

Display the result for five different numbers.

## Challenge Exercise: Student Management Functions

Develop a small Student Management program using separate functions.

The program should support the following operations:

1. Display student details.
2. Calculate total marks.
3. Calculate average marks.
4. Check pass or fail.
5. Display the final result.

**Requirements:**

1. Store student details using an object.
2. Store subject marks using an array.
3. Create separate functions for each operation.
4. Pass the required information through function parameters.
5. Return calculated values wherever appropriate.
6. Use function calls to execute each operation.
7. Avoid repeating the same calculation in multiple places.

## Key Learning Outcomes

After completing these exercises, students should be able to:

1. Define and invoke JavaScript functions.
2. Pass parameters and arguments.
3. Return values from functions.
4. Differentiate function declarations and function expressions.
5. Implement arrow functions.
6. Apply default parameters.
7. Understand global, local and block scope.
8. Develop modular programs using reusable functions.