# 2. Hoisting and Temporal Dead Zone (TDZ)

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Explain hoisting in JavaScript.
2. Understand how `var`, `let`, and `const` behave during hoisting.
3. Explain the Temporal Dead Zone (TDZ).
4. Identify and understand `ReferenceError` caused by accessing variables before initialization.

## 2. Introduction to Hoisting

Hoisting is a JavaScript behaviour in which variable and function declarations are processed before the code in their scope is executed.

This means that JavaScript creates the necessary bindings for declarations when entering a scope. However, different types of declarations behave differently.

Consider the following example:

```javascript
console.log(studentName);

var studentName = "Ananya";

console.log(studentName);
```

**Output:**

```text
undefined
Ananya
```

Why does this happen?

Although the variable is written after the first `console.log()`, JavaScript processes the `var` declaration before executing the statements.

Conceptually, the code behaves like this:

```javascript
var studentName;

console.log(studentName);

studentName = "Ananya";

console.log(studentName);
```

Notice that only the declaration is processed earlier. The assignment remains at its original execution point.

## 3. Hoisting with `var`

Variables declared using `var` are hoisted and initialized with `undefined`.

Example:

```javascript
console.log(course);

var course = "MERN Stack";

console.log(course);
```

**Output:**

```text
undefined
MERN Stack
```

**Explanation:**

1. The declaration of `course` is processed before execution.
2. Its initial value is `undefined`.
3. The first `console.log()` displays `undefined`.
4. The assignment gives the variable the value `"MERN Stack"`.
5. The second `console.log()` displays the assigned value.

## 4. Hoisting with `let`

Variables declared using `let` are also hoisted. However, they are not initialized until execution reaches their declaration.

Consider:

```javascript
console.log(studentName);

let studentName = "Ananya";

console.log(studentName);
```

**Output:**

```text
ReferenceError: Cannot access 'studentName' before initialization
```

Unlike `var`, a `let` variable cannot be accessed before its declaration has been evaluated.

Once execution reaches the declaration, the variable is initialized and can be accessed normally.

## 5. Hoisting with `const`

Variables declared using `const` also experience hoisting, but they remain uninitialized until execution reaches their declaration.

Example:

```javascript
console.log(collegeName);

const collegeName = "ABC Engineering College";

console.log(collegeName);
```

**Output:**

```text
ReferenceError: Cannot access 'collegeName' before initialization
```

A `const` variable must also be initialized when it is declared.

```javascript
const collegeName = "ABC Engineering College";
```

The following declaration is invalid:

```javascript
const collegeName;
```

## 6. Temporal Dead Zone (TDZ)

The **Temporal Dead Zone (TDZ)** is the period between entering a scope and the point at which a `let` or `const` variable is initialized.

During this period, the variable binding exists, but accessing it results in a `ReferenceError`.

Consider:

```javascript
{
    // TDZ begins when this block is entered.

    // Accessing studentAge here causes ReferenceError.

    let studentAge = 20;

    // TDZ ends when the declaration is evaluated.

    console.log(studentAge);
}
```

**Output:**

```text
20
```

The TDZ applies to both `let` and `const`.

### Important Points about TDZ

1. `let` and `const` declarations are hoisted.
2. Their bindings are created when the scope is entered.
3. They remain uninitialized until execution reaches their declarations.
4. Accessing them before initialization causes a `ReferenceError`.
5. The TDZ helps prevent accidental access to variables before they are ready.

## 7. Comparison of `var`, `let`, and `const` During Hoisting

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Hoisted | Yes | Yes | Yes |
| Initial value before declaration executes | `undefined` | Uninitialized | Uninitialized |
| Accessible before declaration executes | Yes | No | No |
| TDZ | No | Yes | Yes |
| Must be initialized at declaration | No | No | Yes |

## 8. Practical Example: Student Management System

Consider a student registration application in which we store a student's name and registration status.

```javascript
console.log(studentName);

var studentName = "Rahul";

console.log(studentName);

let registrationStatus = "Pending";

console.log(registrationStatus);

const collegeName = "ABC Engineering College";

console.log(collegeName);
```

**Output:**

```text
undefined
Rahul
Pending
ABC Engineering College
```

The first statement displays `undefined` because `studentName` is declared using `var`.

The other variables are accessed only after their declarations, so no error occurs.

## 9. Key Takeaways

1. Hoisting is the processing of declarations before execution within their scope.
2. `var` is initialized with `undefined` during its declaration processing.
3. `let` and `const` are hoisted but remain uninitialized until their declarations execute.
4. Accessing a `let` or `const` variable during its TDZ results in a `ReferenceError`.
5. Understanding hoisting helps students avoid unexpected errors in JavaScript programs.

**Programming Recommendation:** Declare variables before using them. Prefer `const` by default and use `let` when reassignment is required. Avoid using `var` in modern JavaScript code.