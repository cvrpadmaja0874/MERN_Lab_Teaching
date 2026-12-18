# Topic 6: JavaScript Loops – Exercises

## Objective

Practice JavaScript looping statements to perform repetitive operations, process arrays and objects, and solve problems related to student and employee management systems.

## Exercise 1: Basic `for` Loop

Write a JavaScript program to print numbers from 1 to 20 using a `for` loop.

**Expected output:**
```text
1
2
3
...
20
```

## Exercise 2: Sum of Natural Numbers

Write a program to calculate the sum of the first 10 natural numbers using a `for` loop.

**Expected output:**
```text
Sum = 55
```

## Exercise 3: Multiplication Table

Write a program to accept a number and print its multiplication table up to 10.

**Example:**
```text
Enter number: 5

5 x 1 = 5
5 x 2 = 10
...
5 x 10 = 50
```

## Exercise 4: Reverse Counting Using `while`

Write a program using a `while` loop to print numbers from 10 down to 1.

## Exercise 5: Do-While Loop

Write a program using a `do...while` loop to print numbers from 1 to 5.

Then modify the initial condition so that the loop condition is false at the beginning. Observe how many times the loop body executes.

## Exercise 6: Process Student Names Using `for...of`

Create an array containing the names of five students.

Use a `for...of` loop to display each student's name.

**Example:**
```javascript
let students = ["Ananya", "Rahul", "Priya", "Kiran", "Sneha"];
```

## Exercise 7: Display Object Properties Using `for...in`

Create a student object with the following properties:

- studentId
- name
- department
- year
- marks

Use a `for...in` loop to display all property names and their corresponding values.

## Exercise 8: Use of `break`

Write a program to print numbers from 1 to 10. Stop the loop when the number reaches 7 using the `break` statement.

## Exercise 9: Use of `continue`

Write a program to print numbers from 1 to 20, skipping all even numbers using the `continue` statement.

## Exercise 10: Nested Loops

Write a program using nested loops to display the following pattern:

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

## Exercise 11: Student Marks Processing

Create an array containing the marks of six students.

Write a program to:

1. Display each student's marks.
2. Calculate the total marks.
3. Calculate the average marks.
4. Count the number of students who passed (marks greater than or equal to 40).
5. Count the number of students who failed.

## Exercise 12: Student Result Processing

Create an array containing the marks of eight students.

Use a loop to display the result of each student:

- Marks greater than or equal to 40: Pass
- Marks below 40: Fail

Use the `continue` statement to skip further processing for students who failed.

## Exercise 13: Employee Salary Processing

Create an array containing the salaries of five employees.

Write a program to:

1. Display each employee's salary.
2. Calculate the total salary expenditure.
3. Calculate the average salary.
4. Count employees earning more than ₹40,000.

## Exercise 14: Find the Largest Number

Create an array of numbers:

```javascript
let numbers = [25, 78, 12, 95, 43, 67];
```

Write a program using a loop to find and display the largest number in the array.

## Exercise 15: Search for a Student

Create an array containing student names.

Write a program to search for a particular student name.

- Display a message if the student is found.
- Display an appropriate message if the student is not found.
- Use the `break` statement to stop searching once the student is found.

## Challenge Exercise: Menu-Driven Student Management

Write a menu-driven JavaScript program using loops and conditional statements.

The menu should contain:

```text
1. Display Student Names
2. Calculate Total Marks
3. Calculate Average Marks
4. Exit
```

Requirements:

1. Use an array to store student names and another array to store their marks.
2. Use a `do...while` loop to repeatedly display the menu.
3. Use a `switch` statement to process the selected option.
4. Display the appropriate result for each option.
5. Terminate the program when the user selects Exit.

## Key Learning Outcomes

After completing these exercises, students should be able to:

1. Select appropriate looping statements for repetitive tasks.
2. Iterate through arrays and objects.
3. Apply `break` and `continue` statements.
4. Implement nested loops.
5. Process student and employee records using loops.
6. Combine loops with conditional statements to solve practical problems.