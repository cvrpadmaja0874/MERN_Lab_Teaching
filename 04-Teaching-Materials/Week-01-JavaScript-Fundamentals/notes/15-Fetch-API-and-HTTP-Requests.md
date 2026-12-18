# Topic 15: Fetch API and HTTP Requests

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand HTTP requests and responses.
2. Explain the role of APIs in web applications.
3. Understand the Fetch API.
4. Send GET requests to retrieve data from a server.
5. Process JSON responses.
6. Handle HTTP errors and network errors.
7. Use `async/await` with Fetch.
8. Send POST requests with JSON data.
9. Apply Fetch API concepts to student records.

## 2. Introduction to HTTP Requests

Web applications frequently communicate with servers to retrieve or submit data.

For example, in a Student Management System:

- The frontend requests student records from the backend.
- The backend retrieves the records from the database.
- The backend sends the requested data to the frontend.
- The frontend displays the student records.

This communication generally takes place using HTTP (Hypertext Transfer Protocol).

### 2.1 HTTP Request

An HTTP request is a message sent by a client to a server to request information or perform an operation.

A request generally contains:

1. HTTP method.
2. URL.
3. Headers.
4. Optional request body.

Example:

```http
GET https://example.com/api/students
```

### 2.2 HTTP Response

An HTTP response is the message returned by the server to the client.

A response generally contains:

1. Status code.
2. Response headers.
3. Response body.

Example:

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

Response body:

```json
[
    {
        "id": 1,
        "name": "Ravi",
        "course": "CSE"
    },
    {
        "id": 2,
        "name": "Priya",
        "course": "IT"
    }
]
```

## 3. Common HTTP Methods

HTTP methods indicate the operation that the client wants to perform.

| Method | Purpose | Example |
|---|---|---|
| GET | Retrieve data | Get all students |
| POST | Create new data | Add a student |
| PUT | Replace an existing resource | Update all student details |
| PATCH | Partially update a resource | Update student email |
| DELETE | Delete a resource | Delete a student |

These methods are commonly used when developing REST APIs.

## 4. Introduction to APIs

API stands for Application Programming Interface.

An API allows two software applications to communicate with each other.

For example, a React frontend can communicate with a Node.js and Express backend through REST API endpoints.

Consider the following Student Management API endpoints:

| HTTP Method | Endpoint | Operation |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/1` | Retrieve a student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/1` | Update a student |
| DELETE | `/api/students/1` | Delete a student |

The backend processes these requests and returns appropriate responses.

## 5. Introduction to the Fetch API

The Fetch API is a built-in JavaScript interface used to make HTTP requests.

It allows JavaScript applications to communicate with servers and retrieve or send data.

Syntax:

```javascript
fetch(url)
    .then(response => {
        // Process the response
    })
    .catch(error => {
        // Handle network errors
    });
```

The `fetch()` method returns a Promise.

The Promise resolves to a Response object when a response is received.

**Important:** A Fetch Promise generally does not reject just because the server returns an HTTP error status such as 404 or 500. We must check `response.ok` or `response.status` ourselves.

## 6. Making a GET Request

A GET request is used to retrieve data from a server.

Example:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });
```

Explanation:

1. `fetch()` sends a GET request to the specified URL.
2. The server returns a response.
3. `response.json()` reads and parses the response body as JSON.
4. The parsed data is displayed using `console.log()`.
5. `catch()` handles errors such as network failures.

Note that `response.json()` also returns a Promise.

## 7. Understanding the Response Object

The Fetch API provides a Response object containing information about the server response.

Important properties include:

| Property | Description |
|---|---|
| `response.status` | HTTP status code |
| `response.ok` | `true` for status codes from 200 to 299 |
| `response.statusText` | Status message, when provided |
| `response.headers` | Response headers |
| `response.url` | Final response URL |

Example:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
        console.log("Status:", response.status);
        console.log("Success:", response.ok);

        return response.json();
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log(error.message);
    });
```

## 8. Handling HTTP Errors

A server may return different HTTP status codes.

Common status codes include:

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

Since HTTP error responses do not automatically reject the Fetch Promise, we should explicitly check `response.ok`.

Example:

```javascript
fetch("https://jsonplaceholder.typicode.com/users/999")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        return response.json();
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });
```

This approach helps distinguish unsuccessful HTTP responses from network errors.

## 9. Using Fetch with async/await

JavaScript also allows us to use Fetch with `async/await`.

This approach makes asynchronous code easier to read.

Example:

```javascript
async function getStudents() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const students = await response.json();

        console.log(students);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

getStudents();
```

Explanation:

1. The `async` keyword declares an asynchronous function.
2. `await fetch()` waits for the HTTP response.
3. `response.ok` checks whether the response indicates success.
4. `await response.json()` waits for the response body to be parsed.
5. `try...catch` handles HTTP errors that we throw and network or parsing errors.

## 10. Sending Data Using a POST Request

A POST request is commonly used to send new data to a server.

The Fetch API allows us to specify the HTTP method, headers and request body.

Example:

```javascript
const student = {
    name: "Anil",
    email: "anil@example.com",
    course: "CSE"
};

fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(student)
})
.then(response => {
    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.json();
})
.then(data => {
    console.log("Student added:", data);
})
.catch(error => {
    console.log("Error:", error.message);
});
```

Explanation:

1. `method: "POST"` specifies the HTTP method.
2. `Content-Type` indicates that the request body contains JSON.
3. `JSON.stringify()` converts the JavaScript object into a JSON string.
4. `body` contains the data sent to the server.
5. The response is converted into JSON.

**Note:** JSONPlaceholder is a demonstration API. It simulates creating data and does not permanently store the submitted student record.

## 11. Sending POST Requests Using async/await

The same operation can be implemented using `async/await`.

```javascript
async function addStudent() {
    const student = {
        name: "Anil",
        email: "anil@example.com",
        course: "CSE"
    };

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(student)
            }
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const result = await response.json();

        console.log("Student added:", result);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

addStudent();
```

## 12. Fetch API and JSON

JSON (JavaScript Object Notation) is a lightweight data format commonly used for exchanging data between frontend and backend applications.

The Fetch API commonly uses JSON for sending and receiving data.

Two important operations are:

### 12.1 JSON.stringify()

Converts a JavaScript object into a JSON string.

```javascript
const student = {
    id: 101,
    name: "Ravi",
    course: "CSE"
};

const jsonData = JSON.stringify(student);

console.log(jsonData);
```

### 12.2 response.json()

Reads the response body and parses JSON into a JavaScript value.

```javascript
const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
);

const data = await response.json();

console.log(data);
```

Remember:

- `JSON.stringify()` converts a JavaScript value into a JSON string.
- `response.json()` reads and parses the response body.
- `JSON.parse()` converts a JSON string into a JavaScript value.

## 13. GET and POST Request Comparison

| Feature | GET | POST |
|---|---|---|
| Purpose | Retrieve data | Submit data |
| Request body | Usually not used | Commonly used |
| Data transmission | Usually through URL/query parameters | Usually through request body |
| Typical operation | View student records | Add a student |
| Fetch method | `GET` (default) | `POST` |

## 14. Practical Application in a MERN Application

Consider the Student Management System.

The React frontend needs to retrieve student information from the Express backend.

The communication flow is:

1. React component sends a GET request.
2. Express receives the request.
3. Express communicates with MongoDB through Mongoose.
4. MongoDB returns student records.
5. Express sends a JSON response.
6. React processes the response and displays the records.

Similarly, when a new student is added:

1. The user enters student details in a React form.
2. React sends a POST request using Fetch.
3. Express receives and validates the data.
4. Mongoose stores the student record in MongoDB.
5. Express returns a response.
6. React displays an appropriate success or error message.

This is the foundation of frontend-backend communication in a MERN application.

## 15. Key Takeaways

1. HTTP is used for communication between clients and servers.
2. APIs provide interfaces through which applications exchange data.
3. Fetch API is used to make HTTP requests from JavaScript.
4. Fetch returns a Promise.
5. `response.json()` parses JSON response data asynchronously.
6. `response.ok` should be checked to detect unsuccessful HTTP responses.
7. GET requests retrieve data, while POST requests submit data.
8. `JSON.stringify()` converts JavaScript objects into JSON strings.
9. Fetch can be used with both Promises and `async/await`.
10. Fetch API is an important part of frontend-backend integration in MERN applications.

---

**End of Topic 15**