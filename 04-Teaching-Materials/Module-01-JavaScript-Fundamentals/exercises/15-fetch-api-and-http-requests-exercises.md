# Topic 15: Fetch API and HTTP Requests – Exercises

## Learning Objectives

After completing these exercises, students should be able to:

1. Understand HTTP requests and responses.
2. Use the Fetch API to retrieve data from a server.
3. Process JSON responses.
4. Handle HTTP errors and network errors.
5. Use Fetch with Promises and `async/await`.
6. Send data using POST requests.
7. Process student records retrieved from an API.

---

## Exercise 1: Retrieve All Users Using GET

Write a JavaScript program using the Fetch API to retrieve all users from the following API:

```text
https://jsonplaceholder.typicode.com/users
```

Requirements:

1. Send a GET request using `fetch()`.
2. Convert the response into JSON.
3. Display all user records.
4. Display the total number of users.

**Expected Output:**

Display the retrieved user records and the total number of records.

## Exercise 2: Display Selected User Details

Retrieve user information from:

```text
https://jsonplaceholder.typicode.com/users/1
```

Requirements:

1. Use Fetch API to retrieve the user.
2. Display the following details:
   - User ID
   - Name
   - Username
   - Email
   - City
3. Handle errors using `catch()` or `try...catch`.

## Exercise 3: Understand the Response Object

Write a program to retrieve users and display the following response properties:

1. `response.status`
2. `response.statusText`
3. `response.ok`
4. `response.url`
5. `response.headers`

Also display the total number of users returned by the API.

## Exercise 4: Handle HTTP Errors

Write a program to retrieve a user using the following URL:

```text
https://jsonplaceholder.typicode.com/users/999
```

Requirements:

1. Send a GET request.
2. Check the `response.ok` property.
3. If the response is unsuccessful, throw an error.
4. Display an appropriate error message.

**Hint:** Fetch does not automatically reject a Promise for HTTP error status codes such as 404.

## Exercise 5: Retrieve Users Using async/await

Write an asynchronous function named `getUsers()`.

Requirements:

1. Use `async/await`.
2. Retrieve all users using Fetch API.
3. Convert the response into JSON.
4. Display the user names and email addresses.
5. Handle errors using `try...catch`.

## Exercise 6: Add a New Student Using POST

Create a student object containing:

```javascript
const student = {
    name: "Karthik Rao",
    email: "karthik.rao@example.com",
    course: "CSE"
};
```

Use the following API:

```text
https://jsonplaceholder.typicode.com/users
```

Requirements:

1. Send a POST request.
2. Set the request method to `"POST"`.
3. Set the `Content-Type` header to `"application/json"`.
4. Convert the student object using `JSON.stringify()`.
5. Send the object through the request body.
6. Display the server response.

**Note:** JSONPlaceholder simulates the creation of a record. It does not permanently store the submitted data.

## Exercise 7: Handle Network Errors

Write a program that attempts to retrieve student records from an invalid URL.

Requirements:

1. Use `fetch()`.
2. Handle the network error using `catch()` or `try...catch`.
3. Display an appropriate error message.
4. Explain the difference between a network error and an HTTP error.

## Exercise 8: Process Indian Student Records

Create an array containing at least 10 Indian student records, including both boys and girls.

Each student should have:

- Student ID
- Name
- Gender
- Email
- Course

Use the following sample names:

1. Aarav Sharma
2. Ananya Reddy
3. Rahul Kumar
4. Priya Nair
5. Arjun Patel
6. Sneha Verma
7. Vikram Rao
8. Kavya Iyer
9. Rohan Gupta
10. Divya Krishnan

Requirements:

1. Display all student names.
2. Display all student email addresses.
3. Display male students.
4. Display female students.
5. Filter students whose names contain the letter `a`.
6. Display the total number of students.

Use `forEach()` and `filter()` wherever appropriate.

## Exercise 9: Display Students by Course

Using the student records created in Exercise 8:

1. Display all CSE students.
2. Display all IT students.
3. Display all ECE students.
4. Count the number of students in each course.

Use the `filter()` method.

## Exercise 10: Retrieve and Filter API Data

Retrieve users using the JSONPlaceholder API.

Requirements:

1. Retrieve all users.
2. Display users whose names contain the letter `a`.
3. Display users whose email addresses end with `.com`.
4. Display the total number of filtered users.

Use `filter()` and `forEach()`.

## Exercise 11: Compare Promise-Based Fetch and async/await

Implement the same GET request in two ways:

**Part A:** Using `.then()` and `.catch()`.

**Part B:** Using `async/await` and `try...catch`.

Compare both approaches in terms of readability and error handling.

## Exercise 12: Display User Address Details

Retrieve all users from:

```text
https://jsonplaceholder.typicode.com/users
```

Requirements:

1. Display the user name.
2. Display the city.
3. Display the street.
4. Display the ZIP code.

Use nested object properties and `forEach()`.

## Exercise 13: Student Management API Mini Assignment

Write a JavaScript program that demonstrates basic student data retrieval and submission using the Fetch API.

Use JSONPlaceholder as the demonstration API.

Requirements:

1. Retrieve all users using GET.
2. Display their names and email addresses.
3. Retrieve one user using their ID.
4. Create a new Indian student object.
5. Submit the student using POST.
6. Check the response status.
7. Handle HTTP and network errors.
8. Display the server response.

Use `async/await` and `try...catch`.

---

## Challenge Exercise

### Student Record Analysis

Retrieve the users from JSONPlaceholder and perform the following operations:

1. Display all user names.
2. Find the user whose ID is 5.
3. Filter users whose names contain the letter `a`.
4. Display users from a particular city.
5. Count the total number of users.
6. Display the email addresses of all filtered users.
7. Handle unsuccessful HTTP responses.

Use Fetch API, `async/await`, `find()`, `filter()` and `forEach()`.

---

## Viva Questions

1. What is HTTP?
2. What is an API?
3. What is the Fetch API?
4. What does the `fetch()` method return?
5. What is the purpose of the GET method?
6. What is the purpose of the POST method?
7. What is a Response object?
8. What is the difference between `response.status` and `response.ok`?
9. Why do we use `response.json()`?
10. What is the purpose of `JSON.stringify()`?
11. Why is `Content-Type` specified in a POST request?
12. Does Fetch automatically reject a Promise for a 404 response?
13. How can HTTP errors be handled?
14. What is the difference between an HTTP error and a network error?
15. What is the difference between `.then()` and `async/await`?
16. Why do we use `try...catch` with Fetch?
17. What is a REST API?
18. How does a React frontend communicate with an Express backend?

---

## Submission Guidelines

1. Save the programs in the appropriate `examples` or practice folder as instructed by the faculty.
2. Use meaningful variable and function names.
3. Include comments explaining important operations.
4. Execute each program and verify the output.
5. Handle errors appropriately.
6. Be prepared to explain the request-response process.

**End of Topic 15 Exercises**