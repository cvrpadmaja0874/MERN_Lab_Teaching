# 1. JavaScript Variables and Scope

## 1.1 Learning Objectives

After completing this topic, students should be able to:

1. Explain the concept of variables in JavaScript.
2. Differentiate between declaration, initialization and assignment.
3. Use `var`, `let` and `const` appropriately.
4. Explain reassignment and redeclaration.
5. Differentiate between function scope and block scope.
6. Apply variables in a practical Student Management application.

## 1.2 Introduction to Variables

A variable is a named identifier used to store a value that can be accessed and manipulated during program execution.

JavaScript is a dynamically typed language. A variable does not need an explicit data type declaration. Its type is determined by the value assigned to it.

**Syntax:**

```javascript
let variableName = value;
```

**Example:**

```javascript
let studentName = "Ananya";
let rollNumber = 101;
let marks = 85.5;
let isActive = true;

console.log(studentName);
console.log(rollNumber);
console.log(marks);
console.log(isActive);
```

**Output:**

```text
Ananya
101
85.5
true
```

## 1.3 Declaration, Initialization and Assignment

These terms describe different operations involving variables.

1. **Declaration:** Creating a variable using a declaration keyword.
2. **Initialization:** Assigning its initial value.
3. **Assignment:** Giving or updating the value of a variable.

**Example:**

```javascript
let studentName;           // Declaration

studentName = "Ananya";    // Initialization

studentName = "Rahul";     // Reassignment

console.log(studentName);
```

**Output:**

```text
Rahul
```

A variable can also be declared and initialized in a single statement:

```javascript
let department = "CSE";
```

## 1.4 Variable Declaration Keywords

JavaScript provides three keywords for declaring variables:

1. `var`
2. `let`
3. `const`

### 1.4.1 The var Keyword

`var` is the traditional keyword used to declare variables in JavaScript.

**Example:**

```javascript
var studentName = "Ananya";

console.log(studentName);

studentName = "Rahul";

console.log(studentName);
```

**Output:**

```text
Ananya
Rahul
```

A variable declared using `var` can be reassigned and redeclared within the same scope.

```javascript
var marks = 85;
var marks = 90;

console.log(marks);
```

**Output:**

```text
90
```

### 1.4.2 The let Keyword

`let` was introduced in ECMAScript 2015 (ES6).

It is used when the value of a variable may change during program execution.

**Example:**

```javascript
let marks = 85;

console.log(marks);

marks = 92;

console.log(marks);
```

**Output:**

```text
85
92
```

A variable declared using `let` can be reassigned but cannot be redeclared in the same scope.

```javascript
let marks = 85;

// SyntaxError: Identifier 'marks' has already been declared
let marks = 90;
```

A `let` variable can be declared first and initialized later.

```javascript
let department;

department = "CSE";

console.log(department);
```

### 1.4.3 The const Keyword

`const` is used to declare a variable whose binding cannot be reassigned after initialization.

**Example:**

```javascript
const collegeName = "IARE";

console.log(collegeName);
```

A `const` variable must be initialized at the time of declaration.

```javascript
const collegeName; // SyntaxError
```

Reassignment is not permitted:

```javascript
const collegeName = "IARE";

collegeName = "ABC College"; // TypeError
```

**Important clarification:** For objects and arrays declared using `const`, their contents can still be modified. The restriction applies to reassignment of the variable binding.

```javascript
const student = {
    name: "Ananya",
    marks: 85
};

student.marks = 92; // Valid

console.log(student.marks);
```

**Output:**

```text
92
```

However, assigning a completely different object to `student` is not permitted.

## 1.5 Comparison of var, let and const

| Feature | var | let | const |
|---|---|---|---|
| Reassignment | Allowed | Allowed | Not allowed |
| Redeclaration in same scope | Allowed | Not allowed | Not allowed |
| Block scope | No | Yes | Yes |
| Function scope | Yes | Yes | Yes |
| Initialization during declaration | Optional | Optional | Mandatory |

**Recommended practice:** Prefer `const` by default. Use `let` when reassignment is required. Avoid `var` in modern JavaScript applications.

## 1.6 Scope in JavaScript

Scope determines where a variable can be accessed in a program.

Important types of scope include:

1. Global scope
2. Function scope
3. Block scope

### 1.6.1 Global Scope

A variable declared outside functions and blocks at the top level of a script is available throughout that script, subject to module and execution-context rules.

```javascript
let collegeName = "IARE";

function displayCollege() {
    console.log(collegeName);
}

displayCollege();
console.log(collegeName);
```

**Output:**

```text
IARE
IARE
```

### 1.6.2 Function Scope

Variables declared using `var`, `let` or `const` inside a function are local to that function unless explicitly returned or otherwise exposed.

```javascript
function displayStudent() {
    let studentName = "Ananya";

    console.log(studentName);
}

displayStudent();

// console.log(studentName); // ReferenceError
```

The variable `studentName` cannot be accessed outside the function.

### 1.6.3 Block Scope

A block is a group of statements enclosed within curly braces `{ }`.

Variables declared using `let` and `const` are limited to the block in which they are declared.

```javascript
{
    var a = 10;
    let b = 20;
    const c = 30;
}

console.log(a); // 10

// console.log(b); // ReferenceError
// console.log(c); // ReferenceError
```

The variable declared using `var` is not limited to the block. The variables declared using `let` and `const` are block-scoped.

## 1.7 Practical Application: Student Management System

Consider the following example:

```javascript
const collegeName = "IARE";

let studentName = "Ananya";
let marks = 85;

const rollNumber = 101;

console.log("College:", collegeName);
console.log("Student:", studentName);
console.log("Roll Number:", rollNumber);
console.log("Initial Marks:", marks);

// Updating student information
studentName = "Rahul";
marks = 92;

console.log("Updated Student Information");
console.log("Student:", studentName);
console.log("Roll Number:", rollNumber);
console.log("Updated Marks:", marks);
```

**Explanation:**

1. `collegeName` is declared using `const` because we do not intend to reassign it.
2. `studentName` is declared using `let` because the name may be updated.
3. `marks` is declared using `let` because marks may change.
4. `rollNumber` is declared using `const` because we do not intend to reassign it.

## 1.8 Key Points to Remember

1. JavaScript supports `var`, `let` and `const` for variable declarations.
2. `var` is function-scoped, not block-scoped.
3. `let` and `const` are block-scoped.
4. `let` permits reassignment but not redeclaration in the same scope.
5. `const` does not permit reassignment and must be initialized during declaration.
6. A `const` object or array can have its contents modified.
7. Prefer `const` and use `let` when reassignment is necessary.

## 1.9 Practice Questions

**Question 1:** What is the output?

```javascript
let x = 10;
x = 20;

console.log(x);
```

**Answer:** `20`

**Question 2:** What happens when the following code executes?

```javascript
const x = 10;
x = 20;
```

**Answer:** A `TypeError` occurs because a `const` binding cannot be reassigned.

**Question 3:** What is the output?

```javascript
{
    var a = 10;
    let b = 20;
}

console.log(a);
```

**Answer:** `10`

**Question 4:** What happens when the following statement executes?

```javascript
{
    let b = 20;
}

console.log(b);
```

**Answer:** A `ReferenceError` occurs because `b` is accessible only within its block.

**Question 5:** Which declaration keyword should be preferred when a variable does not need reassignment?

**Answer:** `const`

## 1.10 Laboratory Exercise

Create a JavaScript program named `student-variables.js` with the following requirements:

1. Declare a constant for the college name.
2. Declare variables for student name, roll number, department and marks.
3. Display all student information.
4. Update the student's name and marks.
5. Display the updated information.
6. Try reassigning the college name and observe the error.
7. Create a block containing `var`, `let` and `const` variables. Test their accessibility outside the block.

**Expected outcome:** Students should understand variable declarations, reassignment, redeclaration and scope through a practical student-record example.