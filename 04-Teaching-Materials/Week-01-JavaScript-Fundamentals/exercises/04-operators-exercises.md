# Exercises – JavaScript Operators

**Week 1: JavaScript Fundamentals**

**Topic 4: Operators**

## Part A: Conceptual Questions

1. What is an operator? What is an operand?
2. List the different categories of JavaScript operators.
3. What is the difference between arithmetic and assignment operators?
4. Explain the difference between `==` and `===` with an example.
5. What is the difference between `&&` and `||`?
6. What is short-circuit evaluation?
7. Explain pre-increment and post-increment.
8. What is the purpose of the ternary operator?
9. What is operator precedence?
10. What is the difference between `typeof` and `instanceof`?

## Part B: Predict the Output

Predict the output before executing each program. Explain the reason for each result.

### Exercise 1: Arithmetic Operators

```javascript
let a = 15;
let b = 4;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** 2);
```

### Exercise 2: Assignment Operators

```javascript
let marks = 50;

marks += 20;
marks *= 2;
marks -= 10;
marks /= 2;

console.log(marks);
```

### Exercise 3: Comparison Operators

```javascript
console.log(10 == "10");
console.log(10 === "10");
console.log(20 != "20");
console.log(20 !== "20");
console.log(15 > 10);
console.log(15 <= 10);
```

### Exercise 4: Logical Operators

```javascript
let marks = 75;
let attendance = 80;

console.log(marks >= 40 && attendance >= 75);
console.log(marks >= 90 || attendance >= 75);
console.log(!(marks >= 40));
```

### Exercise 5: Short-Circuit Evaluation

```javascript
console.log("Hello" && "JavaScript");
console.log(0 && "JavaScript");
console.log("" || "Default");
console.log("Student" || "Default");
console.log(null || "Unknown");
```

### Exercise 6: Increment and Decrement

```javascript
let x = 5;

console.log(x++);
console.log(x);
console.log(++x);
console.log(x--);
console.log(--x);
console.log(x);
```

### Exercise 7: Ternary Operator

```javascript
let marks = 35;

let result = marks >= 40 ? "Pass" : "Fail";

console.log(result);
```

Change the value of `marks` to 65 and predict the new output.

### Exercise 8: Operator Precedence

```javascript
console.log(10 + 5 * 2);
console.log((10 + 5) * 2);
console.log(20 - 4 / 2);
console.log(2 ** 3 * 2);
```

## Part C: Find and Correct the Errors

### Exercise 9: Comparison

The following program is intended to check whether a student has exactly 50 marks as a number.

```javascript
let marks = "50";

if (marks === 50) {
    console.log("Marks are 50");
} else {
    console.log("Marks are not 50");
}
```

Identify the reason for the unexpected result and correct the program.

### Exercise 10: Logical Operators

A student is eligible for an examination only if:

- Marks are at least 40.
- Attendance is at least 75%.

Find and correct the logical operator used in the following program.

```javascript
let marks = 65;
let attendance = 60;

if (marks >= 40 || attendance >= 75) {
    console.log("Eligible for Examination");
} else {
    console.log("Not Eligible");
}
```

### Exercise 11: Increment Operator

Identify the difference between the following statements and correct the program to display the incremented value.

```javascript
let count = 10;

console.log(count++);
console.log(count);
```

## Part D: Programming Exercises

### Exercise 12: Student Marks Calculation

Write a JavaScript program to:

1. Store marks of three subjects.
2. Calculate the total marks using the addition operator.
3. Calculate the average.
4. Display the total and average marks.

### Exercise 13: Employee Salary Calculation

Write a program to calculate an employee's final salary.

Given:

- Basic salary = ₹30,000
- Allowance = ₹5,000
- Deduction = ₹2,000

Calculate and display the final salary using arithmetic operators.

### Exercise 14: Student Eligibility

Write a program to check whether a student is eligible for an examination.

Conditions:

- Marks must be at least 40.
- Attendance must be at least 75%.

Use comparison and logical operators.

### Exercise 15: Even or Odd

Write a program that:

1. Stores an integer.
2. Uses the remainder operator (`%`) to check whether it is even or odd.
3. Displays the result.

### Exercise 16: Pass or Fail

Write a program that accepts a student's marks and uses the ternary operator to display:

- "Pass" if marks are 40 or above.
- "Fail" otherwise.

### Exercise 17: Update Student Marks

Write a program that:

1. Initializes a student's marks to 60.
2. Adds 10 bonus marks using `+=`.
3. Subtracts 5 penalty marks using `-=`.
4. Displays the final marks.

### Exercise 18: Increment and Decrement

Write a program that:

1. Initializes a variable `count` to 10.
2. Performs pre-increment.
3. Performs post-increment.
4. Performs pre-decrement.
5. Performs post-decrement.
6. Displays the value after each operation.

## Part E: Challenge Exercises

### Exercise 19: Student Result Evaluation

Create a program to evaluate a student's result.

Conditions:

1. Marks must be at least 40 to pass.
2. Attendance must be at least 75% to be eligible.
3. A student who satisfies both conditions is eligible for the certificate.

Use comparison and logical operators to determine and display the result.

### Exercise 20: Scholarship Eligibility

A student is eligible for a scholarship if either of the following conditions is satisfied:

- Marks are at least 90.
- Marks are at least 80 and attendance is at least 95%.

Write a program using logical operators to determine scholarship eligibility.

### Exercise 21: Operator Precedence Challenge

Predict the output and explain the evaluation order.

```javascript
let result = 10 + 5 * 2 - 8 / 4;

console.log(result);

let value = 5;
value += 3 * 2;

console.log(value);
```

### Exercise 22: Short-Circuit Challenge

Predict the output and explain why the second operand may or may not be evaluated.

```javascript
let marks = 80;

let result1 = marks >= 40 && "Passed";
let result2 = marks < 40 && "Failed";
let result3 = marks >= 90 || "Not Eligible";

console.log(result1);
console.log(result2);
console.log(result3);
```

## Instructions for Students

1. Attempt all output-prediction questions before running the programs.
2. Explain the difference between expected and actual output.
3. Execute the programs using Node.js.
4. Complete programming exercises independently.
5. Use meaningful variable names and comments.
6. Test programs with different input values.