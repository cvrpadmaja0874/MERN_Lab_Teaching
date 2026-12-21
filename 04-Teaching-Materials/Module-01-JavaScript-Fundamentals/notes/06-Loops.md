# JavaScript Loops

**Week 1: JavaScript Fundamentals**

**Topic 6: Loops**

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand the purpose of loops in JavaScript.
2. Implement `for`, `while` and `do-while` loops.
3. Understand `for...of` and `for...in` loops.
4. Use `break` and `continue` statements.
5. Implement nested loops.
6. Iterate through arrays and objects.
7. Apply loops to practical application scenarios.

## 2. Introduction to Loops

A loop is a programming structure that executes a block of code repeatedly as long as a specified condition is satisfied.

Loops help avoid writing the same statements multiple times.

For example, consider displaying the names of five students.

Without a loop:

```javascript
console.log("Ananya");
console.log("Rahul");
console.log("Priya");
console.log("Kiran");
console.log("Sneha");
```

Using a loop:

```javascript
let students = ["Ananya", "Rahul", "Priya", "Kiran", "Sneha"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}
```

The loop executes the same statement for each student.

JavaScript provides the following loop structures:

1. `for`
2. `while`
3. `do-while`
4. `for...of`
5. `for...in`

## 3. The for Loop

The `for` loop is generally used when the number of iterations is known or when iteration is controlled by a counter.

### Syntax

```javascript
for (initialization; condition; update) {
    // Statements to execute
}
```

The three parts are:

1. **Initialization:** Executes once before the loop begins.
2. **Condition:** Evaluated before each iteration. The loop continues while the condition is true.
3. **Update:** Executes after each iteration.

### Example

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Output:

```text
1
2
3
4
5
```

### Example: Display Student Records

```javascript
let students = ["Ananya", "Rahul", "Priya"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}
```

The loop uses the array index to access each student name.

## 4. The while Loop

The `while` loop executes a block of code as long as the specified condition is true.

It is useful when the number of iterations is not known in advance.

### Syntax

```javascript
while (condition) {
    // Statements
}
```

### Example

```javascript
let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}
```

The condition is checked before every iteration.

**Important:** Ensure that the condition eventually becomes false. Otherwise, the loop may execute indefinitely.

## 5. The do-while Loop

The `do-while` loop executes the block of code at least once, because the condition is checked after the block executes.

### Syntax

```javascript
do {
    // Statements
} while (condition);
```

### Example

```javascript
let count = 1;

do {
    console.log(count);
    count++;
} while (count <= 5);
```

### Difference Between while and do-while

| Feature | while | do-while |
|---|---|---|
| Condition checking | Before execution | After execution |
| Minimum executions | Zero | One |
| Execution | Condition-controlled | Executes once before checking |
| Semicolon | Not required after the block | Required after while condition |

### Example: Condition Initially False

```javascript
let a = 10;

while (a < 5) {
    console.log("While Loop");
}

do {
    console.log("Do-While Loop");
} while (a < 5);
```

The `while` loop does not execute, whereas the `do-while` loop executes once.

## 6. The for...of Loop

The `for...of` loop is used to iterate over the values of iterable objects such as arrays and strings.

### Syntax

```javascript
for (let value of iterable) {
    // Statements
}
```

### Example: Iterating Through an Array

```javascript
let subjects = ["Java", "JavaScript", "React", "Node.js"];

for (let subject of subjects) {
    console.log(subject);
}
```

The loop directly provides each element's value without requiring an array index.

### Example: Iterating Through a String

```javascript
let course = "MERN";

for (let character of course) {
    console.log(character);
}
```

**Important:** Use `for...of` when you need the values of an iterable rather than its property keys or array indices.

## 7. The for...in Loop

The `for...in` loop iterates over the enumerable property keys of an object.

### Syntax

```javascript
for (let key in object) {
    // Statements
}
```

### Example: Iterating Through an Object

```javascript
let student = {
    studentId: 101,
    name: "Ananya",
    department: "CSE",
    marks: 85
};

for (let key in student) {
    console.log(key, student[key]);
}
```

Here:

- `key` represents the property name.
- `student[key]` accesses the corresponding property value.

### Using for...in with Arrays

Although `for...in` can iterate over an array's enumerable keys, it is generally not recommended for ordinary array iteration.

Prefer `for`, `for...of`, or array methods when working with array elements.

## 8. break Statement

The `break` statement immediately terminates the loop.

### Example

```javascript
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }

    console.log(i);
}
```

The loop terminates when `i` becomes 5.

Output:

```text
1
2
3
4
```

## 9. continue Statement

The `continue` statement skips the current iteration and proceeds to the next iteration.

### Example

```javascript
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

The value 3 is skipped.

Output:

```text
1
2
4
5
```

### Difference Between break and continue

| break | continue |
|---|---|
| Terminates the loop | Skips the current iteration |
| Control moves outside the loop | Control proceeds to the next iteration |
| Used to stop execution | Used to skip selected iterations |

## 10. Nested Loops

A loop placed inside another loop is called a nested loop.

The inner loop executes completely for every iteration of the outer loop.

### Example: Multiplication Table

```javascript
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i, "x", j, "=", i * j);
    }
}
```

### Example: Pattern Printing

```javascript
for (let i = 1; i <= 4; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}
```

Output:

```text
*
* *
* * *
* * * *
```

## 11. Iterating Through Arrays and Objects

Loops are frequently used in application development to process collections of records.

### Example: Student Marks

```javascript
let marks = [85, 90, 78, 92, 88];

let total = 0;

for (let mark of marks) {
    total += mark;
}

let average = total / marks.length;

console.log("Total Marks:", total);
console.log("Average Marks:", average);
```

### Example: Employee Records

```javascript
let employee = {
    employeeId: 101,
    name: "Rahul",
    department: "IT",
    salary: 45000
};

for (let property in employee) {
    console.log(property + ": " + employee[property]);
}
```

## 12. Choosing the Appropriate Loop

| Loop | Suitable Situation |
|---|---|
| `for` | When iteration is controlled by a counter |
| `while` | When repetition depends on a condition |
| `do-while` | When the code must execute at least once |
| `for...of` | When accessing values of arrays and other iterables |
| `for...in` | When accessing enumerable property keys of objects |

## 13. Key Takeaways

1. Loops execute statements repeatedly.
2. The `for` loop is useful for counter-controlled iteration.
3. The `while` loop checks its condition before execution.
4. The `do-while` loop executes at least once.
5. The `for...of` loop iterates over iterable values.
6. The `for...in` loop iterates over enumerable property keys.
7. `break` terminates a loop.
8. `continue` skips the current iteration.
9. Nested loops allow one loop inside another.
10. Loops are essential for processing arrays, objects and collections of application records.