# Exercises – JavaScript Data Types

**Week 1: JavaScript Fundamentals**

**Topic 3: JavaScript Data Types**

## Part A: Conceptual Questions

1. What is a data type in JavaScript?
2. What is meant by dynamic typing?
3. Classify JavaScript data types into primitive and non-primitive categories.
4. List the seven primitive data types in JavaScript.
5. What is the difference between `null` and `undefined`?
6. What is the difference between primitive and non-primitive data types?
7. Why does `typeof null` return `"object"`?
8. Why does `typeof []` return `"object"`?
9. How can we check whether a variable contains an array?
10. What is the purpose of the `BigInt` and `Symbol` data types?

## Part B: Predict the Output

Predict the output of each program before executing it. Explain your reasoning.

### Exercise 1: Basic Data Types

```javascript
let name = "Rahul";
let age = 21;
let isStudent = true;
let address;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof address);
```

### Exercise 2: Null and Undefined

```javascript
let a;
let b = null;

console.log(a);
console.log(b);

console.log(typeof a);
console.log(typeof b);
```

### Exercise 3: Special Number Values

```javascript
console.log(typeof NaN);
console.log(typeof Infinity);
console.log(10 / 0);
console.log("JavaScript" * 2);
```

### Exercise 4: Array and Object

```javascript
let marks = [80, 90, 85];

let student = {
    name: "Ananya",
    age: 20
};

console.log(typeof marks);
console.log(typeof student);
console.log(Array.isArray(marks));
console.log(Array.isArray(student));
```

### Exercise 5: Type Conversion

```javascript
let a = "25";
let b = Number(a);

console.log(a + 5);
console.log(b + 5);
console.log(typeof a);
console.log(typeof b);
```

### Exercise 6: Type Coercion

```javascript
console.log("10" + 5);
console.log("10" - 5);
console.log("10" * 5);
console.log("10" / 5);
```

### Exercise 7: Truthy and Falsy Values

```javascript
console.log(Boolean(0));
console.log(Boolean(" "));
console.log(Boolean(""));
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(null));
```

## Part C: Find and Correct the Errors

### Exercise 8

Identify the problem and correct the following code.

```javascript
let studentAge = "20";

let nextYearAge = studentAge + 1;

console.log(nextYearAge);
```

Expected objective: Display the student's next-year age as a number.

### Exercise 9

Identify why the following code does not correctly check whether a value is an array.

```javascript
let subjects = ["Java", "JavaScript", "React"];

if (typeof subjects === "array") {
    console.log("It is an array");
} else {
    console.log("It is not an array");
}
```

Correct the condition.

### Exercise 10

Correct the following program to convert the marks into a number before calculating the total.

```javascript
let marks1 = "80";
let marks2 = "90";

let total = marks1 + marks2;

console.log("Total Marks:", total);
```

## Part D: Programming Exercises

### Exercise 11: Student Information

Write a JavaScript program to store the following student information:

1. Student ID
2. Student name
3. Age
4. Marks
5. Registration status
6. Email address

Use appropriate data types and display each value along with its data type.

### Exercise 12: Student Marks Array

Create an array containing marks of five subjects.

Perform the following operations:

1. Display the complete array.
2. Display the first and last elements.
3. Display the array length.
4. Check whether the variable is an array using `Array.isArray()`.

### Exercise 13: Employee Record

Create an employee object containing:

1. Employee ID
2. Employee name
3. Department
4. Salary
5. Employment status

Display all properties and their data types.

### Exercise 14: Type Conversion

Write a program that:

1. Stores a student's marks as a string.
2. Converts the string into a number.
3. Adds five bonus marks.
4. Displays the final marks and its data type.

### Exercise 15: Truthy and Falsy Values

Write a program that checks the Boolean conversion of the following values:

1. `0`
2. `1`
3. `""`
4. `"JavaScript"`
5. `null`
6. `undefined`
7. `[]`
8. `{}`

Display the original value and its Boolean result.

## Part E: Challenge Exercises

### Exercise 16: Student Result Processing

Create a student object with the following properties:

- Student name
- Subject marks stored as an array
- Total marks
- Average marks
- Result status

Perform the following operations:

1. Calculate the total marks.
2. Calculate the average marks.
3. Determine whether the student has passed.
4. Display all information with appropriate labels.

### Exercise 17: Understanding Type Coercion

Predict the output of the following statements and explain why.

```javascript
console.log(5 + "5");
console.log(5 - "5");
console.log(true + 1);
console.log(false + 10);
console.log(null + 5);
console.log(undefined + 5);
```

### Exercise 18: BigInt and Symbol

Write a program that:

1. Creates two BigInt values.
2. Adds the values and displays the result.
3. Creates two Symbols with the same description.
4. Checks whether the two Symbols are equal.
5. Displays the data types using `typeof`.

## Instructions for Students

1. Attempt the output-prediction questions before executing the programs.
2. Write down the expected output and reasoning.
3. Execute the programs using Node.js.
4. Compare the actual output with your prediction.
5. Complete the programming exercises independently.
6. Use meaningful variable names and appropriate comments.