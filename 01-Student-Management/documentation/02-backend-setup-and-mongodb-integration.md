# Backend Setup and MongoDB Integration

## 1. Introduction

This document describes the development of the backend application for the Student Management System using Node.js, Express.js, MongoDB and Mongoose.

The backend exposes REST APIs to manage student information and stores student records in MongoDB.

## 2. Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | Object Data Modeling (ODM) library |

## 3. Create the Backend Project

Navigate to the Student Management project directory:

```bash
cd "01-Student-Management/backend"
```

Initialize the Node.js project:

```bash
npm init -y
```

Configure `package.json`:

```json
{
  "name": "student-management-backend",
  "version": "1.0.0",
  "description": "Backend application for Student Management System using Node.js, Express.js and MongoDB",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "keywords": [
    "mern",
    "student-management",
    "nodejs",
    "express",
    "mongodb"
  ],
  "author": "C V Rama padmaja",
  "license": "ISC",
  "type": "commonjs"
}
```

The `dev` script uses Node.js watch mode to restart the server when monitored files change.

## 4. Install Backend Dependencies

Install Express.js:

```bash
npm install express
```

Install Mongoose:

```bash
npm install mongoose
```

Verify the installed dependencies:

```bash
npm list express mongoose
```

## 5. Backend Folder Structure

The backend directory is organized as follows:

```text
backend/
│
├── config/
│   └── db.js
│
├── models/
│   └── Student.js
│
├── routes/
│   └── studentRoutes.js
│
├── node_modules/
│
├── package.json
├── package-lock.json
└── server.js
```

### Purpose of Directories and Files

| File / Directory | Responsibility |
|---|---|
| config/ | Database configuration |
| db.js | MongoDB connection |
| models/ | Mongoose data models |
| Student.js | Student schema and model |
| routes/ | REST API route definitions |
| studentRoutes.js | Student API operations |
| server.js | Express application and server initialization |
| package.json | Project metadata and dependencies |
| package-lock.json | Records dependency versions |

## 6. Create the Express Server

Create `server.js` in the backend directory.

The Express application is initialized using:

```javascript
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student Management System API is running");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
```

The `express.json()` middleware parses incoming JSON request bodies.

The home route verifies that the API server is running.

## 7. Configure MongoDB Connection

Create the `config` directory and add `db.js`.

The connection is established using Mongoose:

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/student_db"
        );

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error(
            "MongoDB connection failed:",
            error.message
        );

        process.exit(1);
    }
};

module.exports = connectDB;
```

### Connection Details

| Parameter | Value |
|---|---|
| Database Server | Local MongoDB |
| Host | 127.0.0.1 |
| Port | 27017 |
| Database | student_db |

## 8. Initialize Express After Database Connection

Update `server.js` to establish the database connection before starting the HTTP server.

```javascript
const express = require("express");
const connectDB = require("./config/db");

const app = express();
const PORT = 5000;

app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");

app.get("/", (req, res) => {
    res.send("Student Management System API is running");
});

app.use("/api/students", studentRoutes);

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();
```

The server starts only after the initial MongoDB connection succeeds.

## 9. Create the Student Schema and Model

Create the `models` directory and add `Student.js`.

```javascript
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        rollNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        course: {
            type: String,
            required: true,
            trim: true
        },

        year: {
            type: Number,
            required: true,
            min: 1,
            max: 4
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
```

### Student Schema Fields

| Field | Data Type | Constraints |
|---|---|---|
| name | String | Required, trimmed |
| rollNumber | String | Required, unique, trimmed |
| course | String | Required, trimmed |
| year | Number | Required, minimum 1, maximum 4 |

The `timestamps` option automatically maintains `createdAt` and `updatedAt`.

Mongoose maps the `Student` model to the `students` collection by default.

## 10. Create Student Routes

Create the `routes` directory and add `studentRoutes.js`.

The Student model is imported into the route file:

```javascript
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
```

### 10.1 GET All Students

```javascript
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving students",
            error: error.message
        });
    }
});
```

This endpoint retrieves all student documents from MongoDB.

### 10.2 POST Add a Student

```javascript
router.post("/", async (req, res) => {
    try {
        const newStudent = new Student(req.body);

        const savedStudent = await newStudent.save();

        res.status(201).json({
            message: "Student added successfully",
            student: savedStudent
        });
    } catch (error) {
        res.status(400).json({
            message: "Error adding student",
            error: error.message
        });
    }
});

module.exports = router;
```

This endpoint creates and saves a student document in MongoDB.

## 11. Run the Backend Application

Ensure that the MongoDB Windows service is running.

Navigate to the backend directory and execute:

```bash
npm run dev
```

Expected output:

```text
MongoDB connected successfully
Server is running on http://localhost:5000
```

## 12. Test the Backend APIs

The APIs are tested using the curl command from Git Bash.

### 12.1 Test the Home Route

```bash
curl http://localhost:5000/
```

Expected response:

```text
Student Management System API is running
```

### 12.2 Retrieve All Students

```bash
curl http://localhost:5000/api/students
```

Expected response includes the student records stored in MongoDB.

### 12.3 Add a Student

```bash
curl -X POST http://localhost:5000/api/students \
-H "Content-Type: application/json" \
-d '{"name":"Rahul Sharma","rollNumber":"23CSE102","course":"CSE","year":3}'
```

Expected response includes:

```json
{
    "message": "Student added successfully",
    "student": {
        "name": "Rahul Sharma",
        "rollNumber": "23CSE102",
        "course": "CSE",
        "year": 3
    }
}
```

The actual response also contains the generated `_id`, timestamps and Mongoose version field.

### 12.4 Verify the Inserted Record

Execute:

```bash
curl http://localhost:5000/api/students
```

The response should contain both:

1. Ananya Rao – 23CSE101
2. Rahul Sharma – 23CSE102


## 13. Student CRUD API Implementation and Testing

The Student Management backend provides REST API endpoints to perform Create, Read, Update, and Delete (CRUD) operations on student records stored in MongoDB.

### 13.1 Available API Endpoints

| Operation | HTTP Method | Endpoint | Description |
|---|---|---|---|
| Create | POST | `/api/students` | Add a new student |
| Read All | GET | `/api/students` | Retrieve all students |
| Read by ID | GET | `/api/students/:id` | Retrieve a student using MongoDB ID |
| Update | PUT | `/api/students/:id` | Update student details |
| Delete | DELETE | `/api/students/:id` | Delete a student using MongoDB ID |

### 13.2 API Testing

The endpoints were tested using Git Bash and the `curl` command.

**1. Retrieve all students**

```bash
curl http://localhost:5000/api/students
```

**2. Add a new student**

```bash
curl -X POST http://localhost:5000/api/students \
-H "Content-Type: application/json" \
-d '{"name":"Rahul Sharma","rollNumber":"23CSE102","course":"CSE","year":3}'
```

**3. Retrieve a student by ID**

```bash
curl http://localhost:5000/api/students/STUDENT_ID
```

**4. Update student details**

```bash
curl -X PUT http://localhost:5000/api/students/STUDENT_ID \
-H "Content-Type: application/json" \
-d '{"name":"Rahul Sharma","rollNumber":"23CSE102","course":"CSE - AI & ML","year":4}'
```

**5. Delete a student**

```bash
curl -X DELETE http://localhost:5000/api/students/STUDENT_ID
```

Replace `STUDENT_ID` with the actual MongoDB document ID.

### 13.3 Error Handling and Verification

The following scenarios were tested:

| Scenario | Expected response | Result |
|---|---|---|
| Retrieve an existing student | 200 OK | Successful |
| Retrieve a non-existing student | 404 Not Found | Successful |
| Retrieve using an invalid ID | 400 Bad Request | Successful |
| Add a student | 201 Created | Successful |
| Update an existing student | 200 OK | Successful |
| Delete an existing student | 200 OK | Successful |
| Retrieve a deleted student | 404 Not Found | Successful |

### 13.4 Backend Development Status

The following components have been implemented:

1. Node.js and Express.js backend setup.
2. MongoDB Community Server installation and configuration.
3. Mongoose installation and database connectivity.
4. Student schema and model creation.
5. Express routing for student operations.
6. CRUD API implementation.
7. Basic API error handling.
8. API testing using Git Bash and curl.

**Status:** Basic Student Management backend CRUD operations implemented and tested successfully.

**Next milestone:** Improve API validation and error handling, including duplicate roll numbers, required fields, and invalid student data.

## 14. API Validation and Error Handling

Validation and error handling were added to the Student CRUD APIs to improve data integrity and provide meaningful responses to clients.

### 14.1 POST – Create Student

The POST endpoint (`POST /api/students`) includes:

- Request body validation.
- Required-field validation through the Mongoose schema.
- Year validation (minimum 1 and maximum 4).
- Duplicate roll-number detection.

| Scenario | HTTP Status |
|---|---:|
| Student created successfully | 201 Created |
| Missing or invalid fields | 400 Bad Request |
| Duplicate roll number | 409 Conflict |
| Unexpected server error | 500 Internal Server Error |

### 14.2 PUT – Update Student

The PUT endpoint (`PUT /api/students/:id`) includes:

- Request body validation.
- An allowlist of permitted fields: `name`, `rollNumber`, `course`, and `year`.
- Mongoose validation during updates.
- Duplicate roll-number detection.
- Invalid student ID handling.

| Scenario | HTTP Status |
|---|---:|
| Student updated successfully | 200 OK |
| Invalid data or no permitted fields | 400 Bad Request |
| Student not found | 404 Not Found |
| Duplicate roll number | 409 Conflict |

### 14.3 DELETE – Delete Student

The DELETE endpoint (`DELETE /api/students/:id`) handles invalid IDs and missing records.

| Scenario | HTTP Status |
|---|---:|
| Student deleted successfully | 200 OK |
| Invalid student ID | 400 Bad Request |
| Student not found | 404 Not Found |

### 14.4 Verification

The following validation and error-handling tests were executed successfully:

1. POST: Valid student creation, missing required field, duplicate roll number, and invalid year.
2. PUT: Valid update, invalid year, duplicate roll number, and unauthorized field.
3. DELETE: Invalid ID, non-existent student, and successful deletion.

**Backend milestone status:** Student CRUD operations, basic validation, and error handling have been implemented and tested.

## 15. Backend Final Verification

The Student Management System backend was tested after completing the CRUD API implementation.

### 15.1 Server and Database Verification

| Component | Verification Result |
|---|---|
| Node.js server | Started successfully on port 5000 |
| Express application | Responding to HTTP requests |
| MongoDB connection | Connected successfully |
| Database | `student_db` |

### 15.2 CRUD API Verification

The following operations were tested successfully:

| HTTP Method | Endpoint | Operation | Result |
|---|---|---|---|
| GET | `/` | Check API availability | Passed |
| GET | `/api/students` | Retrieve all students | Passed |
| GET | `/api/students/:id` | Retrieve student by ID | Passed |
| POST | `/api/students` | Add a student | Passed |
| PUT | `/api/students/:id` | Update student details | Passed |
| DELETE | `/api/students/:id` | Delete a student | Passed |

### 15.3 Validation and Error Handling Verification

The following test cases were also verified:

1. Missing required fields – HTTP 400.
2. Duplicate roll number – HTTP 409.
3. Invalid year value – HTTP 400.
4. Invalid student ID – HTTP 400.
5. Valid but nonexistent student ID – HTTP 404.
6. Update containing only unauthorized fields – HTTP 400.
7. Successful student creation – HTTP 201.
8. Successful student update – HTTP 200.
9. Successful student deletion – HTTP 200.
10. Retrieving a deleted student – HTTP 404.

All the above tests passed.

### 15.4 Final Backend Status

The backend implementation and verification are complete for the current project scope.

Completed components:

- Node.js and Express server
- MongoDB database connection using Mongoose
- Student schema and model
- REST API routes
- Complete CRUD operations
- Input validation
- Error handling
- API testing using curl

**Next Development Milestone:** React frontend development using Vite, followed by integration with the Student Management backend.
