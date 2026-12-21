# JavaScript Conditional Statements

**Week 1: JavaScript Fundamentals**

**Topic 5: Conditional Statements**

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand decision-making in JavaScript.
2. Use `if` and `if-else` statements.
3. Implement multiple conditions using `else-if`.
4. Use nested `if` statements.
5. Apply the `switch` statement.
6. Understand the difference between `switch` and `if-else`.
7. Use conditional statements to implement application business rules.

## 2. Introduction

Conditional statements are used to execute different blocks of code based on whether a specified condition is true or false.

In application development, conditional statements help implement decision-making logic.

Examples in a Student Management System:

1. Check whether a student has passed or failed.
2. Determine whether a student is eligible for an examination.
3. Assign grades based on marks.
4. Identify whether a student has sufficient attendance.

JavaScript provides the following conditional statements:

1. `if`
2. `if-else`
3. `else-if`
4. Nested `if`
5. `switch`

## 3. The if Statement

The `if` statement executes a block of code only when the specified condition evaluates to true.

### Syntax

```javascript
if (condition) {
    // Code executed when condition is true
}
```

### Example

```javascript
let marks = 75;

if (marks >= 40) {
    console.log("Student Passed");
}
```

If the condition is true, the message is displayed. Otherwise, the block is skipped.

## 4. The if-else Statement

The `if-else` statement provides two alternative execution paths.

If the condition is true, the `if` block executes. Otherwise, the `else` block executes.

### Syntax

```javascript
if (condition) {
    // Executes when condition is true
} else {
    // Executes when condition is false
}
```

### Example

```javascript
let marks = 35;

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}
```

## 5. The else-if Ladder

The `else-if` ladder is used when multiple conditions need to be checked.

JavaScript evaluates the conditions from top to bottom. The first condition that evaluates to true has its corresponding block executed. The remaining conditions are skipped.

### Syntax

```javascript
if (condition1) {
    // Statement 1
} else if (condition2) {
    // Statement 2
} else if (condition3) {
    // Statement 3
} else {
    // Default statement
}
```

### Example: Student Grade Calculation

```javascript
let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 60) {
    console.log("Grade D");
} else if (marks >= 40) {
    console.log("Grade E");
} else {
    console.log("Fail");
}
```

The order of conditions is important. More specific or higher-threshold conditions should be checked before lower-threshold conditions.

## 6. Nested if Statements

An `if` statement placed inside another `if` statement is called a nested `if`.

Nested conditions are useful when a decision depends on more than one level of checking.

### Example: Examination Eligibility

A student must satisfy two conditions:

1. Marks must be at least 40.
2. Attendance must be at least 75%.

```javascript
let marks = 65;
let attendance = 80;

if (marks >= 40) {
    if (attendance >= 75) {
        console.log("Eligible for Examination");
    } else {
        console.log("Insufficient Attendance");
    }
} else {
    console.log("Student Failed");
}
```

The inner condition is evaluated only when the outer condition is true.

## 7. The switch Statement

The `switch` statement is used when a variable or expression needs to be compared against several possible values.

It provides an alternative to writing multiple `if-else` conditions, particularly when checking for specific values.

### Syntax

```javascript
switch (expression) {
    case value1:
        // Statements
        break;

    case value2:
        // Statements
        break;

    default:
        // Default statements
}
```

### Important Components

1. `switch`: Evaluates the given expression.
2. `case`: Specifies a value to compare with the expression.
3. `break`: Exits the switch statement.
4. `default`: Executes when no case matches.

### Example: Department Selection

```javascript
let department = "CSE";

switch (department) {
    case "CSE":
        console.log("Computer Science and Engineering");
        break;

    case "ECE":
        console.log("Electronics and Communication Engineering");
        break;

    case "ME":
        console.log("Mechanical Engineering");
        break;

    default:
        console.log("Invalid Department");
}
```

### 7.1 Importance of break

The `break` statement prevents execution from continuing into subsequent cases.

Without `break`, JavaScript continues executing the following case statements until it encounters a `break` or reaches the end of the switch block. This behaviour is called fall-through.

Example:

```javascript
let choice = 1;

switch (choice) {
    case 1:
        console.log("Add Student");

    case 2:
        console.log("Update Student");
        break;

    default:
        console.log("Invalid Choice");
}
```

For `choice = 1`, both "Add Student" and "Update Student" are displayed because the first case has no `break`.

## 8. Difference Between if-else and switch

| Feature | if-else | switch |
|---|---|---|
| Purpose | Checks conditions | Compares an expression against case values |
| Conditions | Supports complex conditions | Uses case matching |
| Operators | Supports relational and logical operators | Uses case values |
| Execution | First true branch executes | Matching case executes |
| Default option | `else` | `default` |
| Common use | Ranges and compound conditions | Fixed values and menu choices |

Example:

Use `if-else` for checking whether marks are greater than or equal to a particular value.

Use `switch` for selecting an operation based on a fixed menu option.

## 9. Truthy and Falsy Values in Conditions

JavaScript conditions do not require an expression to be explicitly Boolean. JavaScript converts the expression to a Boolean value when evaluating a condition.

Examples of falsy values:

- `false`
- `0` and `-0`
- `0n`
- `""`
- `null`
- `undefined`
- `NaN`

Other values, including empty arrays and empty objects, are truthy.

Example:

```javascript
let studentName = "";

if (studentName) {
    console.log("Name Available");
} else {
    console.log("Name Not Available");
}
```

## 10. Conditional Statements in Application Development

Conditional statements are essential for implementing business rules in web applications.

### Example 1: Student Result

```javascript
let marks = 78;

if (marks >= 40) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}
```

### Example 2: Attendance Eligibility

```javascript
let attendance = 82;

if (attendance >= 75) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
```

### Example 3: User Role Selection

```javascript
let role = "admin";

switch (role) {
    case "admin":
        console.log("Full Access");
        break;

    case "teacher":
        console.log("Teacher Access");
        break;

    case "student":
        console.log("Student Access");
        break;

    default:
        console.log("Unknown Role");
}
```

## 11. Key Takeaways

1. Conditional statements control program execution based on conditions.
2. `if` executes code when a condition is true.
3. `if-else` provides two alternative execution paths.
4. `else-if` handles multiple conditions.
5. Nested `if` statements support multi-level decision-making.
6. `switch` is useful for matching fixed values.
7. `break` prevents unwanted fall-through in switch statements.
8. `default` handles unmatched switch cases.
9. JavaScript automatically converts values to Boolean when evaluating conditions.
10. Conditional statements are widely used to implement application business rules.