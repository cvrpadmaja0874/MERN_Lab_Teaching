# Topic 14: Asynchronous JavaScript – Event Loop, Promises and async/await

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand synchronous and asynchronous JavaScript.
2. Explain blocking and non-blocking operations.
3. Understand the JavaScript call stack and event loop.
4. Explain callback-based asynchronous operations.
5. Understand JavaScript Promises.
6. Use Promise states and methods.
7. Handle asynchronous operations using `async` and `await`.
8. Handle errors using `.catch()` and `try...catch`.
9. Apply asynchronous programming concepts to student data processing.

## 2. Introduction to Asynchronous JavaScript

JavaScript executes code using a single main thread. It processes synchronous statements in sequence.

However, some operations may take time to complete, such as:

1. Reading files.
2. Accessing a database.
3. Sending HTTP requests.
4. Retrieving information from an API.
5. Setting timers.

JavaScript supports asynchronous programming so that it can continue executing other work while waiting for such operations to complete.

### 2.1 Synchronous JavaScript

In synchronous execution, statements are executed one after another.

Example:

```javascript
console.log("First");
console.log("Second");
console.log("Third");
```

**Output:**

```text
First
Second
Third
```

Each statement completes before the next statement executes.

### 2.2 Asynchronous JavaScript

In asynchronous execution, an operation can be started without requiring the program to wait for it to finish before continuing with subsequent statements.

Example:

```javascript
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");
```

**Output:**

```text
First
Third
Second
```

The callback passed to `setTimeout()` executes after the timer becomes eligible to run.

## 3. Blocking and Non-Blocking Operations

### 3.1 Blocking Operation

A blocking operation prevents further JavaScript execution on the same thread until that operation completes.

Example:

```javascript
console.log("Starting");

const start = Date.now();

while (Date.now() - start < 2000) {
    // Simulating a blocking operation
}

console.log("Completed");
```

The program cannot execute the next statement during the loop.

### 3.2 Non-Blocking Operation

A non-blocking operation allows the program to continue executing while an asynchronous operation is pending.

Example:

```javascript
console.log("Starting");

setTimeout(() => {
    console.log("Operation completed");
}, 2000);

console.log("Program continues");
```

**Output:**

```text
Starting
Program continues
Operation completed
```

The timer does not block the remaining synchronous statements.

## 4. JavaScript Call Stack and Event Loop

JavaScript uses an execution mechanism involving the following concepts:

1. Call Stack
2. Web APIs in browsers or runtime APIs in Node.js
3. Callback Queue (Task Queue)
4. Microtask Queue
5. Event Loop

### 4.1 Call Stack

The call stack keeps track of function calls.

When a function is invoked, it is added to the stack. When it completes, it is removed.

Example:

```javascript
function first() {
    second();
    console.log("First function");
}

function second() {
    console.log("Second function");
}

first();
```

**Output:**

```text
Second function
First function
```

### 4.2 Runtime APIs

Operations such as timers and I/O are handled by the JavaScript runtime environment.

For example, browsers provide Web APIs, while Node.js provides its own runtime APIs.

These environments manage asynchronous operations outside the ordinary JavaScript call stack.

### 4.3 Callback Queue

When certain asynchronous operations complete, their callbacks become eligible to execute through the task queue.

For example, a callback scheduled using `setTimeout()` is generally processed as a task after its timer expires.

### 4.4 Microtask Queue

Promise callbacks, such as those registered using `.then()`, are scheduled as microtasks.

Microtasks are processed after the current synchronous execution finishes and before the next ordinary task is selected.

### 4.5 Event Loop

The event loop coordinates the execution of synchronous code and queued asynchronous callbacks.

A simplified execution sequence is:

1. Execute synchronous code on the call stack.
2. When the stack becomes empty, process pending microtasks.
3. Continue processing microtasks until the microtask queue is empty.
4. Select the next eligible task.
5. Repeat the process.

**Important:** The browser event loop and Node.js event loop have runtime-specific details. This simplified model is sufficient for understanding the basic execution order.

## 5. Understanding Execution Order

Consider the following program:

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("End");
```

**Output:**

```text
Start
End
Promise callback
Timer callback
```

Explanation:

1. `Start` executes immediately.
2. The timer callback is scheduled as a task.
3. The Promise callback is scheduled as a microtask.
4. `End` executes immediately.
5. The Promise microtask executes.
6. The timer callback executes afterward.

A delay of zero milliseconds does not mean that the callback executes immediately.

## 6. Introduction to Promises

A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.

Promises provide a structured way to handle asynchronous results.

Example situations:

- Retrieving student details from an API.
- Fetching employee information from a database.
- Processing an order.
- Uploading a file.

### 6.1 States of a Promise

A Promise can have three states:

| State | Description |
|---|---|
| Pending | Operation has not completed |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

A Promise starts in the pending state and eventually becomes fulfilled or rejected. Once settled, its state cannot change again.

### 6.2 Creating a Promise

A Promise can be created using the `Promise` constructor.

**Syntax:**

```javascript
const promise = new Promise((resolve, reject) => {
    // Asynchronous operation
});
```

- `resolve()` indicates successful completion.
- `reject()` indicates failure.

Example:

```javascript
const studentPromise = new Promise((resolve, reject) => {
    const marks = 75;

    if (marks >= 40) {
        resolve("Student passed");
    } else {
        reject("Student failed");
    }
});
```

## 7. Handling Promises

Promises are commonly handled using:

1. `.then()`
2. `.catch()`
3. `.finally()`

### 7.1 then()

The `.then()` method handles successful completion.

```javascript
studentPromise.then((result) => {
    console.log(result);
});
```

### 7.2 catch()

The `.catch()` method handles rejection or errors in the Promise chain.

```javascript
studentPromise.catch((error) => {
    console.log(error);
});
```

### 7.3 finally()

The `.finally()` method executes after the Promise settles, regardless of whether it was fulfilled or rejected.

```javascript
studentPromise.finally(() => {
    console.log("Operation completed");
});
```

### 7.4 Complete Promise Example

```javascript
const studentPromise = new Promise((resolve, reject) => {
    const marks = 75;

    if (marks >= 40) {
        resolve("Student passed");
    } else {
        reject("Student failed");
    }
});

studentPromise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    })
    .finally(() => {
        console.log("Result processing completed");
    });
```

## 8. Promise Chaining

Promise chaining allows multiple asynchronous operations to be executed in sequence.

The value returned from one `.then()` callback is passed to the next `.then()` callback.

Example:

```javascript
Promise.resolve(10)
    .then(value => {
        console.log("Initial value:", value);
        return value * 2;
    })
    .then(value => {
        console.log("After multiplication:", value);
        return value + 5;
    })
    .then(value => {
        console.log("Final value:", value);
    })
    .catch(error => {
        console.log("Error:", error);
    });
```

**Output:**

```text
Initial value: 10
After multiplication: 20
Final value: 25
```

Each `.then()` returns a new Promise, allowing the chain to continue.

## 9. Promise Methods

JavaScript provides several useful static Promise methods.

### 9.1 Promise.resolve()

Creates an already fulfilled Promise.

```javascript
Promise.resolve("Student data available")
    .then(result => console.log(result));
```

### 9.2 Promise.reject()

Creates an already rejected Promise.

```javascript
Promise.reject("Unable to retrieve student data")
    .catch(error => console.log(error));
```

### 9.3 Promise.all()

Accepts an iterable of Promises and fulfills when all input Promises fulfill.

If any input Promise rejects, the returned Promise rejects.

```javascript
const promise1 = Promise.resolve("Student data");
const promise2 = Promise.resolve("Marks data");
const promise3 = Promise.resolve("Attendance data");

Promise.all([promise1, promise2, promise3])
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error);
    });
```

### 9.4 Promise.allSettled()

Waits until all input Promises settle, whether fulfilled or rejected.

```javascript
const promise1 = Promise.resolve("Student data");
const promise2 = Promise.reject("Marks unavailable");

Promise.allSettled([promise1, promise2])
    .then(results => {
        console.log(results);
    });
```

### 9.5 Promise.race()

Settles with the outcome of the first input Promise to settle.

```javascript
const promise1 = new Promise(resolve => {
    setTimeout(() => resolve("First operation"), 1000);
});

const promise2 = new Promise(resolve => {
    setTimeout(() => resolve("Second operation"), 2000);
});

Promise.race([promise1, promise2])
    .then(result => console.log(result));
```

### 9.6 Promise.any()

Fulfills with the first fulfilled input Promise. It rejects with an `AggregateError` if all input Promises reject.

```javascript
const promise1 = Promise.reject("Source 1 failed");
const promise2 = Promise.resolve("Student data retrieved");

Promise.any([promise1, promise2])
    .then(result => console.log(result))
    .catch(error => console.log(error));
```

## 10. Async and Await

`async` and `await` provide a simpler way to write asynchronous JavaScript code.

They make asynchronous operations easier to read and maintain.

### 10.1 async Keyword

The `async` keyword is used to declare an asynchronous function.

An async function always returns a Promise.

Example:

```javascript
async function displayMessage() {
    return "Welcome to JavaScript";
}

displayMessage().then(message => {
    console.log(message);
});
```

### 10.2 await Keyword

The `await` keyword is used inside an async function to wait for a Promise to settle.

If the Promise fulfills, `await` evaluates to its fulfillment value.

If it rejects, `await` throws the rejection reason.

Example:

```javascript
function getStudent() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Student details retrieved");
        }, 2000);
    });
}

async function displayStudent() {
    console.log("Fetching student details...");

    const result = await getStudent();

    console.log(result);
}

displayStudent();
```

The `await` expression suspends the execution of the async function while the Promise is pending. It does not block the JavaScript thread.

## 11. Error Handling with async/await

Use `try...catch` to handle errors when working with `async` and `await`.

Example:

```javascript
function getStudentResult() {
    return new Promise((resolve, reject) => {
        const marks = 35;

        if (marks >= 40) {
            resolve("Student passed");
        } else {
            reject("Student failed");
        }
    });
}

async function displayResult() {
    try {
        const result = await getStudentResult();
        console.log(result);
    } catch (error) {
        console.log("Error:", error);
    } finally {
        console.log("Result processing completed");
    }
}

displayResult();
```

## 12. Sequential and Parallel Asynchronous Operations

### 12.1 Sequential Execution

When one operation depends on the result of another, execute them sequentially.

```javascript
async function getStudentDetails() {
    return "Student details";
}

async function getStudentMarks() {
    return "Student marks";
}

async function processStudent() {
    const student = await getStudentDetails();
    console.log(student);

    const marks = await getStudentMarks();
    console.log(marks);
}

processStudent();
```

The second operation starts after the first one completes.

### 12.2 Parallel Execution

When independent operations do not depend on one another, they can be started together.

```javascript
async function getStudentDetails() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Student details"), 2000);
    });
}

async function getStudentMarks() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Student marks"), 2000);
    });
}

async function processStudent() {
    const [student, marks] = await Promise.all([
        getStudentDetails(),
        getStudentMarks()
    ]);

    console.log(student);
    console.log(marks);
}

processStudent();
```

Both operations are started before `Promise.all()` waits for their results.

## 13. Practical Application: Student Result Processing

Consider a Student Management System that retrieves student information and marks asynchronously.

```javascript
function getStudent() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                rollNumber: 101,
                name: "Rahul",
                department: "CSE"
            });
        }, 1000);
    });
}

function getMarks() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(85);
        }, 1000);
    });
}

async function displayStudentResult() {
    try {
        console.log("Retrieving student information...");

        const student = await getStudent();
        const marks = await getMarks();

        console.log("Student Name:", student.name);
        console.log("Department:", student.department);
        console.log("Marks:", marks);

        if (marks >= 40) {
            console.log("Result: Pass");
        } else {
            console.log("Result: Fail");
        }
    } catch (error) {
        console.log("Unable to retrieve student result:", error);
    }
}

displayStudentResult();
```

## 14. Comparison: Callbacks, Promises and async/await

| Feature | Callbacks | Promises | async/await |
|---|---|---|---|
| Basic approach | Pass a function | Use a Promise object | Use async functions |
| Result handling | Callback function | then/catch | await and try/catch |
| Readability | Can become difficult with nesting | Supports chaining | Often easier to read |
| Error handling | Must be handled through callback conventions | catch() | try...catch |
| Main use | Event handling and asynchronous APIs | Asynchronous operation management | Writing readable asynchronous code |

## 15. Important Points to Remember

1. Synchronous code executes one statement at a time.
2. Asynchronous operations allow other work to continue while waiting.
3. The call stack manages function execution.
4. The event loop coordinates execution of queued asynchronous callbacks.
5. Promise callbacks are processed through the microtask queue.
6. A Promise can be pending, fulfilled or rejected.
7. `then()` handles fulfillment, while `catch()` handles rejection.
8. `finally()` executes after a Promise settles.
9. `Promise.all()` waits for all input Promises to fulfill.
10. `async` functions always return Promises.
11. `await` simplifies working with Promises.
12. `try...catch` handles errors in async/await code.
13. Independent asynchronous operations can be started together using `Promise.all()`.

## 16. Exercises

1. Write a program to demonstrate synchronous execution.
2. Write a program using `setTimeout()` to demonstrate asynchronous execution.
3. Create a Promise that resolves with a student name.
4. Create a Promise that rejects when student marks are below 40.
5. Handle a Promise using `then()` and `catch()`.
6. Demonstrate the use of `finally()`.
7. Write a Promise chain to calculate a student's final marks after adding bonus marks.
8. Demonstrate `Promise.all()` using three independent operations.
9. Demonstrate `Promise.allSettled()` with fulfilled and rejected Promises.
10. Write an async function that retrieves student details.
11. Handle an error in an async function using `try...catch`.
12. Retrieve student information and marks sequentially using `await`.
13. Retrieve independent student information and attendance data in parallel using `Promise.all()`.
14. Develop a small asynchronous Student Result Processing program using Promises and async/await.