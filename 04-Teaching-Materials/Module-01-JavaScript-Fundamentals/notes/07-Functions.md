# Topic 7: JavaScript Functions

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand the purpose of functions in JavaScript.
2. Declare and call functions.
3. Differentiate between function declarations and function expressions.
4. Use parameters and arguments.
5. Return values from functions.
6. Implement arrow functions.
7. Understand local and global scope in functions.
8. Apply functions to practical Student Management System operations.

## 2. Introduction to Functions

A function is a reusable block of code designed to perform a particular task.

Instead of writing the same code repeatedly, we can define it once inside a function and call it whenever required.

**Advantages of functions:**

1. Code reusability.
2. Reduced code duplication.
3. Better program organization.
4. Easier testing and debugging.
5. Improved readability and maintainability.

**Example:**

```javascript
function displayMessage() {
    console.log("Welcome to JavaScript Functions!");
}

displayMessage();
displayMessage();
```

Here:
- `function` is the keyword used to declare a function.
- `displayMessage` is the function name.
- The statements inside `{ }` form the function body.
- `displayMessage()` calls or invokes the function.

## 3. Function Declaration

A function declaration defines a function using the `function` keyword followed by its name.

**Syntax:**

```javascript
function functionName() {
    // Statements
}
```

**Example:**

```javascript
function displayStudentDetails() {
    console.log("Student Name: Ananya");
    console.log("Department: CSE");
    console.log("Year: 2");
}

displayStudentDetails();
```

A function declaration can be called before its definition because function declarations are hoisted.

## 4. Function Parameters and Arguments

Parameters allow us to pass information into a function.

- **Parameters:** Variables listed in the function definition.
- **Arguments:** Actual values passed when calling the function.

**Example:**

```javascript
function displayStudent(name, department) {
    console.log("Name:", name);
    console.log("Department:", department);
}

displayStudent("Ananya", "CSE");
displayStudent("Rahul", "ECE");
```

Here, `name` and `department` are parameters. `"Ananya"` and `"CSE"` are arguments in the first function call.

A function can accept multiple parameters.

## 5. Function with Return Value

A function can return a result using the `return` statement.

**Syntax:**

```javascript
function functionName(parameters) {
    // Statements
    return value;
}
```

**Example:**

```javascript
function calculateTotal(mark1, mark2, mark3) {
    let total = mark1 + mark2 + mark3;
    return total;
}

let result = calculateTotal(85, 90, 78);

console.log("Total Marks:", result);
```

**Important points:**

1. The `return` statement sends a value back to the calling code.
2. The returned value can be stored in a variable.
3. The function execution stops when a `return` statement is executed.
4. If a function does not explicitly return a value, it returns `undefined`.

## 6. Function Expression

A function expression stores a function in a variable.

**Syntax:**

```javascript
const functionName = function(parameters) {
    // Statements
};
```

**Example:**

```javascript
const calculateAverage = function(mark1, mark2) {
    return (mark1 + mark2) / 2;
};

let average = calculateAverage(85, 95);

console.log("Average Marks:", average);
```

**Function declaration vs function expression**

| Function Declaration | Function Expression |
|---|---|
| Declared using a function name | Function assigned to a variable |
| Function declaration is hoisted | Function expression is not available before its assignment |
| Can be called before its definition | Cannot be called before the variable is initialized |
| Example: `function add() {}` | Example: `const add = function() {};` |

Note: A function expression assigned to a `const` or `let` variable cannot be accessed before initialization because of the Temporal Dead Zone.

## 7. Arrow Functions

Arrow functions provide a shorter syntax for writing function expressions.

They were introduced in ECMAScript 6 (ES6).

**Syntax:**

```javascript
const functionName = (parameters) => {
    // Statements
};
```

**Example:**

```javascript
const calculateTotal = (a, b) => {
    return a + b;
};

console.log(calculateTotal(20, 30));
```

### 7.1 Arrow Function with a Single Expression

When an arrow function contains only one expression, we can omit the curly braces and `return` keyword. The expression is returned automatically.

```javascript
const multiply = (a, b) => a * b;

console.log(multiply(5, 4));
```

### 7.2 Arrow Function with a Single Parameter

Parentheses around a single parameter can be omitted.

```javascript
const square = number => number * number;

console.log(square(5));
```

### 7.3 Arrow Function without Parameters

When there are no parameters, empty parentheses are required.

```javascript
const greet = () => console.log("Welcome!");

greet();
```

## 8. Default Parameters

JavaScript allows us to assign default values to function parameters.

The default value is used when an argument is not provided or when `undefined` is passed.

**Example:**

```javascript
function displayStudent(name, department = "CSE") {
    console.log("Name:", name);
    console.log("Department:", department);
}

displayStudent("Ananya");
displayStudent("Rahul", "ECE");
```

In the first function call, the department is automatically assigned `"CSE"`.

## 9. Variable Scope in Functions

Scope determines where a variable can be accessed in a program.

### 9.1 Global Scope

A variable declared outside a function has global scope and can generally be accessed throughout its accessible program scope.

```javascript
let collegeName = "IARE";

function displayCollege() {
    console.log(collegeName);
}

displayCollege();
console.log(collegeName);
```

### 9.2 Local Function Scope

A variable declared inside a function is local to that function.

```javascript
function calculateMarks() {
    let marks = 85;
    console.log("Marks:", marks);
}

calculateMarks();

// The following would cause a ReferenceError:
// console.log(marks);
```

The variable `marks` cannot be accessed outside the function.

### 9.3 Block Scope inside Functions

Variables declared using `let` and `const` inside a block are accessible only within that block.

```javascript
function checkResult() {
    let marks = 75;

    if (marks >= 40) {
        let result = "Pass";
        console.log(result);
    }

    // result is not accessible here.
    console.log(marks);
}

checkResult();
```

## 10. Practical Application: Student Management System

Functions help organize different operations in a Student Management System.

For example:

```javascript
function displayStudent(name, rollNumber) {
    console.log("Student Name:", name);
    console.log("Roll Number:", rollNumber);
}

function calculateTotal(m1, m2, m3) {
    return m1 + m2 + m3;
}

function calculateAverage(total, subjects) {
    return total / subjects;
}

function checkResult(average) {
    if (average >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

displayStudent("Ananya", 101);

let total = calculateTotal(85, 90, 78);
let average = calculateAverage(total, 3);
let result = checkResult(average);

console.log("Total Marks:", total);
console.log("Average Marks:", average);
console.log("Result:", result);
```

This example demonstrates how separate functions can perform different tasks in the same application.

## 11. Key Takeaways

1. Functions are reusable blocks of code that perform specific tasks.
2. A function must be called to execute its body.
3. Parameters receive information, while arguments provide actual values.
4. The `return` statement sends a result back to the calling code.
5. Function declarations, function expressions and arrow functions provide different ways to define functions.
6. Default parameters provide values when arguments are omitted or `undefined`.
7. Variables declared inside a function have local function scope.
8. Functions improve code reusability, readability and maintainability.

## 12. Topics to Practise

Students should practise:

1. Writing functions without parameters.
2. Writing functions with multiple parameters.
3. Returning calculated values.
4. Converting function expressions into arrow functions.
5. Using default parameters.
6. Creating separate functions for student record and result processing.