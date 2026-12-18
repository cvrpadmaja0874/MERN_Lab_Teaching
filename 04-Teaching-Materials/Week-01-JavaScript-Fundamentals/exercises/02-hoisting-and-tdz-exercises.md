# Exercises – Hoisting and Temporal Dead Zone (TDZ)

**Week 1: JavaScript Fundamentals**

**Topic 2: Hoisting and Temporal Dead Zone**

## Part A: Conceptual Questions

1. What is hoisting in JavaScript?
2. Are `var`, `let`, and `const` declarations hoisted?
3. What is the difference between hoisting with `var` and hoisting with `let`?
4. What is the Temporal Dead Zone (TDZ)?
5. Why does accessing a `let` variable before its declaration produce a `ReferenceError`?
6. Can a `const` variable be declared without initialization? Explain.
7. What is the difference between `undefined` and `ReferenceError` in the context of hoisting?

## Part B: Predict the Output

For each program, predict the output before executing it. Explain your reasoning.

### Exercise 1: Hoisting with var

```javascript
console.log(studentName);

var studentName = "Rahul";

console.log(studentName);
```

Questions:
1. What is displayed by the first `console.log()`?
2. Why does the first statement not produce an error?

### Exercise 2: Hoisting with let

```javascript
console.log(courseName);

let courseName = "MERN Stack";

console.log(courseName);
```

Questions:
1. Will the program execute successfully?
2. What error occurs?
3. Why?

### Exercise 3: Declaration and Initialization

```javascript
var a = 10;
var b = 20;

console.log(a + b);
```

Questions:
1. What is the output?
2. Does hoisting change the output of this program?

### Exercise 4: Block Scope and TDZ

```javascript
{
    console.log(studentAge);

    let studentAge = 21;

    console.log(studentAge);
}
```

Questions:
1. Which statement causes an error?
2. Why does the second `console.log()` not execute?

### Exercise 5: Comparing var and let

```javascript
console.log(first);

var first = 100;

console.log(second);

let second = 200;
```

Questions:
1. Which statement executes successfully?
2. At which statement does execution stop?
3. Explain the difference in behaviour.

### Exercise 6: const and Initialization

```javascript
const college = "ABC College";

console.log(college);
```

Questions:
1. What is the output?
2. Is the declaration valid?

Now consider:

```javascript
const department;

console.log(department);
```

Questions:
1. Is this declaration valid?
2. What error occurs?

## Part C: Find and Correct the Errors

### Exercise 7

Identify and correct the error.

```javascript
console.log(studentId);

let studentId = 101;
```

### Exercise 8

Identify and correct the error.

```javascript
const studentName;

studentName = "Ananya";

console.log(studentName);
```

### Exercise 9

Identify and correct the error.

```javascript
{
    console.log(marks);

    const marks = 95;
}
```

## Part D: Programming Exercises

### Exercise 10: Student Registration

Write a JavaScript program that:

1. Declares a student name using `var`.
2. Displays the variable before assigning a value.
3. Assigns a student name.
4. Displays the assigned value.

Observe the output and explain how hoisting works.

### Exercise 11: Understanding TDZ

Write a JavaScript program that:

1. Creates a block using curly braces.
2. Attempts to access a variable declared using `let` before initialization.
3. Handles the resulting error using `try...catch`.
4. Initializes the variable.
5. Displays its value.

### Exercise 12: Compare var, let, and const

Write a JavaScript program demonstrating the behaviour of `var`, `let`, and `const` during hoisting.

Use separate examples and explain the output of each.

## Part E: Challenge Exercise

### Exercise 13: Predict and Explain

Without executing the program initially, predict its output and identify any errors.

```javascript
var course = "JavaScript";

function displayCourse() {
    console.log(course);

    var course = "MERN Stack";

    console.log(course);
}

displayCourse();

console.log(course);
```

Answer the following:

1. What is displayed inside the function before the local assignment?
2. Why does the local variable not initially use the global value?
3. What is displayed after the local assignment?
4. What is displayed by the final statement?

**Hint:** Think about function scope and hoisting of local `var` declarations.

## Instructions for Students

1. Attempt all Part B questions before executing the programs.
2. Write down your predicted outputs.
3. Execute each program separately.
4. Compare actual output with predicted output.
5. Explain the reason for any differences.
6. Complete the programming exercises independently.