# JavaScript Operators

**Week 1: JavaScript Fundamentals**

**Topic 4: Operators**

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand different categories of JavaScript operators.
2. Perform arithmetic and assignment operations.
3. Compare values using comparison operators.
4. Apply logical operators in conditional expressions.
5. Understand increment and decrement operators.
6. Use the ternary operator for conditional expressions.
7. Understand operator precedence and associativity.

## 2. Introduction to Operators

An operator is a special symbol or keyword used to perform an operation on one or more operands.

An operand is the value or variable on which an operator performs an operation.

Example:

```javascript
let total = 10 + 20;
```

Here:
- `10` and `20` are operands.
- `+` is the operator.
- `total` stores the result.

JavaScript provides several categories of operators.

## 3. Arithmetic Operators

Arithmetic operators perform mathematical operations.

| Operator | Description | Example | Result |
|---|---|---|---|
| `+` | Addition | `10 + 5` | `15` |
| `-` | Subtraction | `10 - 5` | `5` |
| `*` | Multiplication | `10 * 5` | `50` |
| `/` | Division | `10 / 5` | `2` |
| `%` | Remainder | `10 % 3` | `1` |
| `**` | Exponentiation | `2 ** 3` | `8` |

Example:

```javascript
let subject1 = 80;
let subject2 = 90;

let total = subject1 + subject2;
let average = total / 2;

console.log("Total Marks:", total);
console.log("Average Marks:", average);
```

### Special Note: Addition Operator

The `+` operator can perform both addition and string concatenation.

```javascript
console.log(10 + 20);
console.log("Java" + "Script");
console.log("Marks: " + 90);
```

The `+` operator may perform string concatenation when one operand is a string.

## 4. Assignment Operators

Assignment operators assign values to variables.

| Operator | Example | Equivalent Expression |
|---|---|---|
| `=` | `x = 10` | Assign 10 to x |
| `+=` | `x += 5` | `x = x + 5` |
| `-=` | `x -= 5` | `x = x - 5` |
| `*=` | `x *= 5` | `x = x * 5` |
| `/=` | `x /= 5` | `x = x / 5` |
| `%=` | `x %= 3` | `x = x % 3` |
| `**=` | `x **= 2` | `x = x ** 2` |

Example:

```javascript
let totalMarks = 100;

totalMarks += 20;
console.log(totalMarks);

totalMarks -= 10;
console.log(totalMarks);
```

## 5. Comparison Operators

Comparison operators compare two values and return a Boolean result: `true` or `false`.

| Operator | Description | Example |
|---|---|---|
| `==` | Equality after type conversion | `10 == "10"` |
| `===` | Strict equality | `10 === "10"` |
| `!=` | Inequality after type conversion | `10 != "20"` |
| `!==` | Strict inequality | `10 !== "10"` |
| `>` | Greater than | `20 > 10` |
| `<` | Less than | `10 < 20` |
| `>=` | Greater than or equal to | `20 >= 20` |
| `<=` | Less than or equal to | `10 <= 20` |

### 5.1 Equality vs Strict Equality

The equality operator `==` compares values after performing type conversion when necessary.

The strict equality operator `===` compares both value and data type without converting the operands.

Example:

```javascript
console.log(10 == "10");
console.log(10 === "10");
```

Output:

```text
true
false
```

**Best Practice:** Prefer `===` and `!==` in application development to avoid unexpected type conversions.

## 6. Logical Operators

Logical operators combine or reverse Boolean conditions.

| Operator | Name | Description |
|---|---|---|
| `&&` | Logical AND | True when both operands are truthy |
| `||` | Logical OR | True when at least one operand is truthy |
| `!` | Logical NOT | Reverses the truthiness of a value |

### 6.1 Logical AND (`&&`)

Returns a truthy value only when both operands are truthy.

Example:

```javascript
let marks = 75;
let attendance = 85;

console.log(marks >= 40 && attendance >= 75);
```

Both conditions must be satisfied.

### 6.2 Logical OR (`||`)

Returns a truthy value when at least one operand is truthy.

Example:

```javascript
let hasScholarship = false;
let hasFeeConcession = true;

console.log(hasScholarship || hasFeeConcession);
```

### 6.3 Logical NOT (`!`)

Reverses the truthiness of an operand.

Example:

```javascript
let isRegistered = false;

console.log(!isRegistered);
```

### Important: Short-Circuit Evaluation

Logical operators do not always return Boolean values. They return one of their operands.

- `&&` returns the first falsy operand, or the last operand if all are truthy.
- `||` returns the first truthy operand, or the last operand if all are falsy.

Example:

```javascript
console.log("Hello" && "JavaScript");
console.log(0 && "JavaScript");

console.log("" || "Default Value");
console.log("Student" || "Default Value");
```

This behaviour is frequently used in JavaScript applications.

## 7. Increment and Decrement Operators

Increment and decrement operators increase or decrease a numeric variable by one.

| Operator | Description |
|---|---|
| `++` | Increments by 1 |
| `--` | Decrements by 1 |

These operators have two forms.

### 7.1 Pre-increment (`++x`)

The variable is incremented first, and then its new value is used.

```javascript
let x = 10;

console.log(++x);
console.log(x);
```

### 7.2 Post-increment (`x++`)

The current value is used first, and then the variable is incremented.

```javascript
let y = 10;

console.log(y++);
console.log(y);
```

The same distinction applies to pre-decrement (`--x`) and post-decrement (`x--`).

## 8. Ternary Operator

The ternary operator is a shorthand way of writing a simple conditional expression.

Syntax:

```javascript
condition ? expressionIfTrue : expressionIfFalse;
```

Example:

```javascript
let marks = 65;

let result = marks >= 40 ? "Pass" : "Fail";

console.log(result);
```

The condition is evaluated first. If it is true, the first expression is selected; otherwise, the second expression is selected.

## 9. String Operator

The `+` operator can concatenate strings.

Example:

```javascript
let firstName = "Ananya";
let lastName = "Reddy";

let fullName = firstName + " " + lastName;

console.log(fullName);
```

The `+=` operator can also append text to an existing string.

```javascript
let message = "Welcome";
message += " to JavaScript";

console.log(message);
```

## 10. Type Operators

JavaScript provides operators that help identify or examine values and objects.

### 10.1 typeof

The `typeof` operator returns a string indicating the type of a value.

```javascript
let age = 20;
let name = "Rahul";

console.log(typeof age);
console.log(typeof name);
```

### 10.2 instanceof

The `instanceof` operator checks whether an object belongs to a particular constructor's prototype chain.

```javascript
let subjects = ["Java", "JavaScript"];

console.log(subjects instanceof Array);
console.log(subjects instanceof Object);
```

## 11. Operator Precedence

Operator precedence determines the order in which operators are evaluated in an expression.

Example:

```javascript
let result = 10 + 5 * 2;

console.log(result);
```

Multiplication is evaluated before addition, so the result is `20`.

Parentheses can be used to control the order of evaluation.

```javascript
let result = (10 + 5) * 2;

console.log(result);
```

The result is `30`.

### Common Operator Precedence (High to Low)

| Operators | Description |
|---|---|
| `()` | Grouping |
| `**` | Exponentiation |
| `*`, `/`, `%` | Multiplication, division, remainder |
| `+`, `-` | Addition, subtraction |
| `<`, `>`, `<=`, `>=` | Relational |
| `==`, `===`, `!=`, `!==` | Equality |
| `&&` | Logical AND |
| `||` | Logical OR |
| `?:` | Conditional |
| `=`, `+=`, `-=`, etc. | Assignment |

Note: Operators at the same precedence level may follow different associativity rules. Parentheses are recommended when an expression could be unclear.

## 12. Practical Application: Student Management System

Consider the following operations in a Student Management System:

```javascript
let studentMarks = 85;
let attendance = 90;
let minimumMarks = 40;
let minimumAttendance = 75;

let isPassed = studentMarks >= minimumMarks;
let isEligible = attendance >= minimumAttendance;

let canReceiveCertificate = isPassed && isEligible;

console.log("Passed:", isPassed);
console.log("Eligible:", isEligible);
console.log("Certificate:", canReceiveCertificate);
```

This example combines arithmetic/comparison and logical operations to implement a simple business rule.

## 13. Key Takeaways

1. Arithmetic operators perform mathematical calculations.
2. Assignment operators assign or update variable values.
3. Comparison operators return Boolean results.
4. Strict equality (`===`) checks both value and type.
5. Logical operators combine or reverse conditions and can return operand values.
6. Increment and decrement operators have pre and post forms.
7. The ternary operator provides a compact conditional expression.
8. `typeof` and `instanceof` help examine values and objects.
9. Operator precedence determines expression evaluation order.
10. Operators are essential for implementing application logic and business rules.