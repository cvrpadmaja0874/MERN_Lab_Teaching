# Exercises – JavaScript Conditional Statements

**Week 1: JavaScript Fundamentals**

**Topic 5: Conditional Statements**

## Part A: Conceptual Questions

1. What are conditional statements in JavaScript?
2. What is the purpose of an `if` statement?
3. Explain the difference between `if` and `if-else`.
4. What is an `else-if` ladder?
5. What is a nested `if` statement?
6. What is the purpose of the `switch` statement?
7. What is the role of the `break` statement in a switch block?
8. What happens when `break` is omitted from a switch case?
9. What is the purpose of the `default` case?
10. What is the difference between `if-else` and `switch`?
11. What are truthy and falsy values?
12. When would you prefer an `if-else` statement over a `switch` statement?

## Part B: Predict the Output

Predict the output before executing each program. Explain your reasoning.

### Exercise 1: Simple if Statement

```javascript
let marks = 75;

if (marks >= 40) {
    console.log("Pass");
}

console.log("Result Processed");
```

### Exercise 2: if-else Statement

```javascript
let age = 16;

if (age >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible to Vote");
}
```

### Exercise 3: else-if Ladder

```javascript
let marks = 82;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else {
    console.log("Grade D");
}
```

### Exercise 4: Nested if

```javascript
let marks = 65;
let attendance = 70;

if (marks >= 40) {
    if (attendance >= 75) {
        console.log("Eligible");
    } else {
        console.log("Attendance Shortage");
    }
} else {
    console.log("Failed");
}
```

### Exercise 5: switch Statement

```javascript
let department = "ECE";

switch (department) {
    case "CSE":
        console.log("Computer Science");
        break;

    case "ECE":
        console.log("Electronics");
        break;

    case "ME":
        console.log("Mechanical");
        break;

    default:
        console.log("Unknown Department");
}
```

### Exercise 6: switch Fall-Through

```javascript
let choice = 2;

switch (choice) {
    case 1:
        console.log("Add");
    case 2:
        console.log("Update");
    case 3:
        console.log("Delete");
        break;
    default:
        console.log("Invalid Choice");
}
```

Identify which statements execute and explain why.

### Exercise 7: Truthy and Falsy Values

```javascript
let studentName = "";

if (studentName) {
    console.log("Name Available");
} else {
    console.log("Name Missing");
}
```

Change `studentName` to `"Rahul"` and predict the output.

## Part C: Find and Correct the Errors

### Exercise 8: Incorrect Grade Evaluation

The following program is intended to assign grades based on marks.

```javascript
let marks = 85;

if (marks >= 40) {
    console.log("Grade E");
} else if (marks >= 60) {
    console.log("Grade D");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 90) {
    console.log("Grade A");
} else {
    console.log("Fail");
}
```

Identify the logical error and rearrange the conditions correctly.

### Exercise 9: Incorrect switch Statement

```javascript
let role = "student";

switch (role) {
    case "admin":
        console.log("Full Access");

    case "teacher":
        console.log("Teacher Access");

    case "student":
        console.log("Student Access");

    default:
        console.log("Unknown Role");
}
```

Correct the program to ensure that only the matching case executes.

### Exercise 10: Incorrect Eligibility Condition

A student is eligible only when marks are at least 40 and attendance is at least 75%.

```javascript
let marks = 35;
let attendance = 90;

if (marks >= 40) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
```

Modify the condition to check both requirements.

## Part D: Programming Exercises

### Exercise 11: Pass or Fail

Write a program to accept a student's marks and display:

- "Pass" if marks are 40 or above.
- "Fail" otherwise.

Use an `if-else` statement.

### Exercise 12: Grade Calculation

Write a program to assign grades based on the following criteria:

| Marks | Grade |
|---|---|
| 90–100 | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| 40–59 | E |
| Below 40 | Fail |

Use an `else-if` ladder.

### Exercise 13: Examination Eligibility

Write a program to check whether a student is eligible for an examination.

Conditions:

1. Marks must be at least 40.
2. Attendance must be at least 75%.

Use nested `if` statements.

Display appropriate messages for each situation.

### Exercise 14: Department Selection

Write a program that accepts a department code and displays the department name.

Use the following codes:

- CSE – Computer Science and Engineering
- ECE – Electronics and Communication Engineering
- EEE – Electrical and Electronics Engineering
- ME – Mechanical Engineering
- CIVIL – Civil Engineering

Use a `switch` statement.

### Exercise 15: Simple Calculator

Write a program that stores two numbers and an operator.

Based on the operator, perform the corresponding operation:

- `+` Addition
- `-` Subtraction
- `*` Multiplication
- `/` Division

Use a `switch` statement.

Display an appropriate message if the operator is invalid. Also, prevent division by zero.

### Exercise 16: Employee Bonus Eligibility

Write a program to determine whether an employee is eligible for a bonus.

Conditions:

- Experience must be at least 3 years.
- Performance rating must be at least 4.

Use logical operators inside an `if` statement.

### Exercise 17: User Role Management

Write a program that accepts a user role and displays the corresponding access level.

Roles:

- admin – Full Access
- teacher – Teacher Access
- student – Student Access
- guest – Read-Only Access

Use a `switch` statement.

## Part E: Challenge Exercises

### Exercise 18: Student Result Processing

Create a program that accepts:

- Student name
- Marks
- Attendance percentage

Apply the following rules:

1. If marks are below 40, display "Fail".
2. If marks are 40 or above but attendance is below 75%, display "Pass – Attendance Shortage".
3. If marks are 40 or above and attendance is at least 75%, display "Pass – Eligible".

Use conditional statements to implement the rules.

### Exercise 19: Scholarship Eligibility

A student is eligible for a scholarship if:

- Marks are at least 90, or
- Marks are at least 80 and attendance is at least 95%.

Write a program using `if-else` and logical operators.

### Exercise 20: Menu-Driven Student Management

Create a simple menu-driven program using `switch`.

Menu:

1. Add Student
2. View Students
3. Update Student
4. Delete Student
5. Exit

Store the menu choice in a variable and display the corresponding operation.

### Exercise 21: Employee Performance Evaluation

Write a program to evaluate employee performance using the following ratings:

| Rating | Performance |
|---|---|
| 5 | Excellent |
| 4 | Very Good |
| 3 | Good |
| 2 | Needs Improvement |
| 1 | Poor |

Use a `switch` statement and handle invalid ratings using `default`.

## Instructions for Students

1. Predict the output before executing the programs.
2. Identify the conditions evaluated in each example.
3. Execute the programs using Node.js.
4. Test programs with different input values.
5. Use meaningful variable names and proper indentation.
6. Use `if-else` for ranges and complex conditions, and `switch` for fixed choices.