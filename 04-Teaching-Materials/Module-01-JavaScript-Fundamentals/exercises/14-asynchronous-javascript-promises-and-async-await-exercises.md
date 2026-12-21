# Topic 14: Asynchronous JavaScript – Promises and async/await Exercises

## Learning Objectives

These exercises provide practical experience with:

1. Synchronous and asynchronous execution.
2. Blocking and non-blocking operations.
3. Callbacks and the event loop.
4. Creating and handling Promises.
5. Promise chaining and Promise methods.
6. Using `async` and `await`.
7. Handling asynchronous errors.
8. Sequential and parallel asynchronous operations.

---

## Exercise 1: Synchronous Execution

Write a JavaScript program that:

1. Displays five messages using `console.log()`.
2. Calls two different functions.
3. Displays messages before and after each function call.
4. Observe and explain the execution order.

## Exercise 2: Asynchronous Execution Using setTimeout()

Write a program that:

1. Displays `Starting the program`.
2. Uses `setTimeout()` to display `First operation completed` after 2 seconds.
3. Displays `Program is continuing` immediately.
4. Uses another `setTimeout()` to display `Second operation completed` after 1 second.

Observe the output order and explain why it differs from the order in which the operations were written.

## Exercise 3: Blocking vs Non-Blocking Operations

Write two programs to demonstrate blocking and non-blocking execution.

1. In the first program, use a loop to simulate a blocking operation for approximately two seconds.
2. In the second program, use `setTimeout()` to simulate a non-blocking operation.
3. Display messages before and after each operation.
4. Compare the execution behaviour.

## Exercise 4: Understanding the Event Loop

Predict the output before executing the following program.

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");
```

Perform the following tasks:

1. Write the expected output.
2. Execute the program.
3. Identify the synchronous statements.
4. Identify the Promise microtask.
5. Identify the timer callback.
6. Explain why the Promise callback executes before the timer callback.

## Exercise 5: Creating and Handling a Promise

Create a Promise that checks a student's marks.

Requirements:

1. Declare a variable containing student marks.
2. If marks are greater than or equal to 40, resolve the Promise with `Student passed`.
3. Otherwise, reject the Promise with `Student failed`.
4. Handle the result using `.then()` and `.catch()`.
5. Use `.finally()` to display `Result processing completed`.

Test the program with both passing and failing marks.

## Exercise 6: Promise Chaining

Create a Promise chain to calculate a student's final marks.

Requirements:

1. Start with 70 marks.
2. Add 5 bonus marks.
3. Add another 10 marks for an assignment.
4. Calculate the final marks.
5. Display the result at each stage.

Use multiple `.then()` methods and handle errors using `.catch()`.

## Exercise 7: Promise.resolve() and Promise.reject()

Write a program to demonstrate:

1. `Promise.resolve()` with a student name.
2. `Promise.reject()` with an error message.
3. Handling fulfilled Promises using `.then()`.
4. Handling rejected Promises using `.catch()`.

## Exercise 8: Promise.all()

Create three Promises representing:

1. Retrieving student details.
2. Retrieving student marks.
3. Retrieving student attendance.

Each Promise should complete after a different delay using `setTimeout()`.

Use `Promise.all()` to:

1. Execute all three operations concurrently.
2. Display all results after every operation succeeds.
3. Handle a rejection if any operation fails.

## Exercise 9: Promise.allSettled()

Create four Promises:

- Two fulfilled Promises.
- Two rejected Promises.

Use `Promise.allSettled()` to display:

1. The status of every Promise.
2. The fulfilled values.
3. The rejection reasons.

Explain how `Promise.allSettled()` differs from `Promise.all()`.

## Exercise 10: Promise.race() and Promise.any()

Create three Promises representing three different sources of student data.

1. Use `Promise.race()` to identify the first Promise to settle.
2. Use `Promise.any()` to identify the first Promise to fulfill.
3. Include at least one rejected Promise.
4. Compare the results of both methods.

## Exercise 11: Using async and await

Create an asynchronous function named `getStudentDetails()`.

Requirements:

1. Return a Promise containing student details.
2. Use `setTimeout()` to simulate a delay of two seconds.
3. Create another async function named `displayStudentDetails()`.
4. Use `await` to retrieve the student details.
5. Display the retrieved information.

## Exercise 12: Error Handling with async/await

Create a function that returns a Promise containing student results.

Requirements:

1. If marks are greater than or equal to 40, resolve the Promise.
2. Otherwise, reject the Promise.
3. Call the function using `await`.
4. Handle errors using `try...catch`.
5. Use `finally` to display a completion message.

Test both successful and unsuccessful cases.

## Exercise 13: Sequential Asynchronous Operations

Develop a program to perform the following operations in sequence:

1. Retrieve student information.
2. Retrieve student marks.
3. Calculate the result.
4. Display the complete student result.

Use separate functions returning Promises.

Use `async` and `await` to ensure that each operation starts only after the previous operation completes.

## Exercise 14: Parallel Asynchronous Operations

Create three independent asynchronous functions:

1. `getStudentDetails()`
2. `getAttendanceDetails()`
3. `getFeeDetails()`

Each function should return a Promise and simulate a delay using `setTimeout()`.

Use `Promise.all()` to execute all three operations concurrently.

Display all retrieved information after all operations succeed.

Compare the total execution time with sequential execution.

---

## Challenge Exercise: Asynchronous Student Management System

Develop a small asynchronous Student Management System using Promises and `async/await`.

Create an array of at least five student records containing:

- Roll number
- Name
- Department
- Marks

Implement the following operations:

1. **Retrieve Students:** Create an asynchronous function that returns all student records after a simulated delay.
2. **Search Student:** Create an asynchronous function that searches for a student using roll number.
3. **Retrieve Marks:** Create an asynchronous function that retrieves the marks of a student.
4. **Calculate Result:** Determine whether the student passed or failed.
5. **Display Student Details:** Display the complete student information.
6. **Handle Errors:** Display an appropriate message when a student does not exist.
7. **Parallel Retrieval:** Retrieve student details and attendance information simultaneously using `Promise.all()`.

Use `try...catch` for error handling and `finally` for completion messages.

---

## Mini Practical Assignment: Student Result Processing

Develop a program that processes student results asynchronously.

The program should:

1. Store at least five student records.
2. Retrieve student records asynchronously.
3. Calculate the average marks.
4. Identify students who passed.
5. Identify the student with the highest marks.
6. Display the results.
7. Handle errors appropriately.

Use Promises and `async/await` wherever appropriate.

---

## Important Practice Points

1. Synchronous code executes sequentially.
2. Asynchronous operations allow other code to continue while an operation is pending.
3. The event loop coordinates execution of queued callbacks.
4. Promise callbacks are processed as microtasks.
5. A Promise has three states: pending, fulfilled and rejected.
6. `.then()` handles fulfillment, `.catch()` handles rejection and `.finally()` runs after settlement.
7. `Promise.all()` rejects if any input Promise rejects.
8. `Promise.allSettled()` waits for all input Promises to settle.
9. `Promise.race()` settles according to the first input Promise to settle.
10. `Promise.any()` fulfills with the first fulfilled input Promise.
11. An `async` function always returns a Promise.
12. `await` suspends the current async function until the Promise settles; it does not block the JavaScript thread.
13. `try...catch` is useful for handling errors in async functions.
14. Independent asynchronous operations can be executed concurrently using `Promise.all()`.

**Submission:** Save your solutions in `14-asynchronous-javascript-exercises.js`, using clear section headings for each exercise. You may also maintain separate files for individual exercises.