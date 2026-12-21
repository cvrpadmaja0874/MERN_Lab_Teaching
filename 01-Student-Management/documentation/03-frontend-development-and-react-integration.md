# Student Management System – Frontend Development

## 1. Introduction

The frontend of the Student Management System is developed using React.js and Vite.

It provides an interface for managing student records through the following operations:

1. View student records.
2. Add a new student.
3. Edit an existing student.
4. Delete a student.

Initially, student records are maintained using React state. In the next development stage, the frontend will communicate with the Express backend and MongoDB database using Axios.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| Vite | Development server and build tool |
| JavaScript | Application programming |
| JSX | Writing UI components |
| CSS | Application styling |
| React Hooks | State and component behaviour |

## 3. Creating the React Application

The frontend was created inside the Student Management project directory.

Command:

```bash
npm create vite@latest frontend -- --template react
```

Navigate into the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite starts the development server and provides a local URL, generally:

```text
http://localhost:5173/
```

Open this URL in a browser to view the React application.

## 4. Understanding the Initial Project Structure

Vite generates several files when creating a React application.

Important files:

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### 4.1 main.jsx

This is the entry point of the React application.

It imports the root component and renders it inside the HTML element whose ID is `root`.

### 4.2 App.jsx

This is the main application component. Other reusable components are integrated into this component.

### 4.3 App.css

Contains styles related to the application layout and its components.

### 4.4 index.css

Contains global CSS styles applicable throughout the application.

### 4.5 index.html

Contains the root HTML element into which React renders the application.

The page title was changed to:

```html
<title>Student Management System</title>
```

## 5. Configuring Global CSS

The default Vite styles were replaced with application-specific global styles.

File: `src/index.css`

```css
/* Global styles for Student Management System */

:root {
    font-family: Arial, Helvetica, sans-serif;
    color: #333333;
    background-color: #f4f6f9;

    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-width: 320px;
    min-height: 100vh;
}

button,
input,
select {
    font: inherit;
}

button {
    cursor: pointer;
}

a {
    text-decoration: none;
}
```

These styles establish the global font, background, box-sizing behaviour and default element appearance.

## 6. Creating the Application Layout

The application uses a common container to maintain consistent alignment.

File: `src/App.css`

The initial layout and header styles:

```css
/* Main application layout */

#root {
    min-height: 100vh;
    width: 100%;
}

.app-container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 0;
}

/* Application header */

.app-header {
    background-color: #1e3a5f;
    color: white;
    padding: 25px;
    border-radius: 8px;
    margin-bottom: 25px;
}

.app-header h1 {
    margin: 0 0 8px;
    font-size: 28px;
}

.app-header p {
    margin: 0;
    color: #dbeafe;
}

/* Responsive layout */

@media (max-width: 768px) {
    .app-container {
        width: 95%;
        padding: 15px 0;
    }

    .app-header h1 {
        font-size: 22px;
    }
}
```

## 7. Creating the Header Component

A reusable Header component was created to display the application title and description.

File: `src/components/Header.jsx`

```jsx
function Header() {
    return (
        <header className="app-header">
            <h1>Student Management System</h1>
            <p>Manage student records efficiently</p>
        </header>
    )
}

export default Header
```

The component is imported into `App.jsx` and rendered using:

```jsx
<Header />
```

This demonstrates component-based development and code reusability.

## 8. Creating the StudentList Component

The StudentList component displays student records in a table.

Initially, temporary student records were maintained directly inside this component. Later, the records were moved to the parent component, `App.jsx`, and passed through props.

Final file: `src/components/StudentList.jsx`

```jsx
function StudentList({ students, onDeleteStudent, onEditStudent }) {

    return (
        <section className="student-list">

            <h2>Student Records</h2>

            <table>
                <thead>
                    <tr>
                        <th>Roll Number</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Year</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.rollNumber}>
                            <td>{student.rollNumber}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>{student.year}</td>
                            <td>
                                <button
                                    onClick={() => onEditStudent(student)}
                                >
                                    Edit
                                </button>

                                {' '}

                                <button
                                    onClick={() =>
                                        onDeleteStudent(student.rollNumber)
                                    }
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </section>
    )
}

export default StudentList
```

### Concepts demonstrated

1. Props: Receiving data and functions from a parent component.
2. Array map(): Generating table rows dynamically.
3. JSX expressions: Embedding JavaScript expressions inside JSX.
4. Event handling: Handling Edit and Delete button clicks.
5. Keys: Using a unique roll number to identify each rendered row.

## 9. Styling the Student Table

The following styles were added to `src/App.css`.

```css
/* Student List */

.student-list {
    margin-top: 30px;
    background-color: white;
    padding: 25px;
    border-radius: 8px;
}

.student-list h2 {
    margin-top: 0;
    margin-bottom: 20px;
    color: #1e3a5f;
}

.student-list table {
    width: 100%;
    border-collapse: collapse;
}

.student-list th,
.student-list td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #dddddd;
}

.student-list th {
    background-color: #1e3a5f;
    color: white;
}

.student-list tr:hover {
    background-color: #f1f5f9;
}

/* Responsive table */

@media (max-width: 600px) {
    .student-list {
        overflow-x: auto;
    }

    .student-list table {
        min-width: 500px;
    }
}
```

## 10. Creating the StudentForm Component

The StudentForm component accepts student details through a form.

The initial version contained only the form interface. Later, React state and event handlers were introduced to make it interactive.

Final file: `src/components/StudentForm.jsx`

```jsx
import { useState, useEffect } from 'react'

function StudentForm({ onAddStudent, editingStudent, onUpdateStudent }) {

    const [formData, setFormData] = useState({
        rollNumber: '',
        name: '',
        course: '',
        year: ''
    })

    useEffect(() => {
        if (editingStudent) {
            setFormData({
                rollNumber: editingStudent.rollNumber,
                name: editingStudent.name,
                course: editingStudent.course,
                year: String(editingStudent.year)
            })
        }
    }, [editingStudent])

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const studentData = {
            ...formData,
            year: Number(formData.year)
        }

        if (editingStudent) {
            onUpdateStudent(studentData)
        } else {
            onAddStudent(studentData)
        }

        setFormData({
            rollNumber: '',
            name: '',
            course: '',
            year: ''
        })
    }

    return (
        <section className="student-form">

            <h2>
                {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Roll Number</label>
                    <input
                        type="text"
                        name="rollNumber"
                        value={formData.rollNumber}
                        onChange={handleChange}
                        placeholder="Enter roll number"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Student Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Course</label>
                    <input
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        placeholder="Enter course"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Year</label>
                    <select
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>
                            Select year
                        </option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                    </select>
                </div>

                <button type="submit">
                    {editingStudent ? 'Update Student' : 'Add Student'}
                </button>

            </form>

        </section>
    )
}

export default StudentForm
```

### Concepts demonstrated

1. useState(): Maintains the values entered in the form.
2. useEffect(): Loads the selected student's details when editing begins.
3. Controlled components: Form fields receive their values from React state.
4. onChange: Updates the form state when the user enters data.
5. onSubmit: Handles form submission.
6. preventDefault(): Prevents the browser's default form submission and page reload.
7. Conditional rendering: Displays Add Student or Update Student depending on the editing state.

## 11. Styling the Student Form

The following styles were added to `src/App.css`.

```css
/* Student Form */

.student-form {
    margin-top: 30px;
    margin-bottom: 30px;
    background-color: white;
    padding: 25px;
    border-radius: 8px;
}

.student-form h2 {
    margin-top: 0;
    margin-bottom: 20px;
    color: #1e3a5f;
}

.form-group {
    margin-bottom: 18px;
}

.form-group label {
    display: block;
    margin-bottom: 7px;
    font-weight: bold;
}

.form-group input,
.form-group select {
    width: 100%;
    padding: 11px;
    border: 1px solid #cccccc;
    border-radius: 5px;
}

.student-form button {
    background-color: #1e3a5f;
    color: white;
    padding: 11px 22px;
    border: none;
    border-radius: 5px;
}

.student-form button:hover {
    background-color: #294f7c;
}
```

## 12. Integrating Components and Managing Student State

The `App.jsx` component acts as the parent component and manages the student records.

The application uses React state to maintain the student array and the currently selected student for editing.

Final file: `src/App.jsx`

```jsx
import { useState } from 'react'
import './App.css'

import Header from './components/Header'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'

function App() {

    const [students, setStudents] = useState([
        {
            rollNumber: "23CSE101",
            name: "Ananya Rao",
            course: "CSE",
            year: 3
        },
        {
            rollNumber: "23CSE102",
            name: "Rahul Sharma",
            course: "CSE",
            year: 2
        },
        {
            rollNumber: "23CSE103",
            name: "Priya Reddy",
            course: "IT",
            year: 1
        }
    ])

    const [editingStudent, setEditingStudent] = useState(null)

    // Add student
    const handleAddStudent = (newStudent) => {
        setStudents([...students, newStudent])
    }

    // Delete student
    const handleDeleteStudent = (rollNumber) => {
        setStudents(
            students.filter(
                (student) => student.rollNumber !== rollNumber
            )
        )
    }

    // Select student for editing
    const handleEditStudent = (student) => {
        setEditingStudent(student)
    }

    // Update student
    const handleUpdateStudent = (updatedStudent) => {
        setStudents(
            students.map((student) =>
                student.rollNumber === editingStudent.rollNumber
                    ? updatedStudent
                    : student
            )
        )

        setEditingStudent(null)
    }

    return (
        <div className="app-container">

            <Header />

            <main>
                <h2>Welcome to Student Management System</h2>

                <p>
                    This application helps manage student information
                    through a simple and user-friendly interface.
                </p>

                <StudentForm
                    onAddStudent={handleAddStudent}
                    editingStudent={editingStudent}
                    onUpdateStudent={handleUpdateStudent}
                />

                <StudentList
                    students={students}
                    onDeleteStudent={handleDeleteStudent}
                    onEditStudent={handleEditStudent}
                />

            </main>

        </div>
    )
}

export default App
```

### Understanding component communication

The parent component maintains the state and passes data and functions to its child components through props.

- App passes student data to StudentList.
- App passes event-handler functions to StudentList.
- App passes add and update functions to StudentForm.
- StudentForm calls the supplied functions when the user submits the form.

This approach is called lifting state up: shared state is maintained in the closest common parent component.

## 13. Frontend CRUD Verification

The React application was tested using temporary in-memory student records.

| Operation | Verification |
|---|---|
| View students | Existing three records displayed |
| Add student | Kavya Reddy added successfully |
| Delete student | Kavya Reddy deleted successfully |
| Edit student | Ananya Rao's course and year updated successfully |

### Important limitation

At this stage, the student records are maintained only in React state.

Therefore:

1. Changes are reflected immediately in the browser.
2. Refreshing the browser resets the records to the initial three sample students.
3. Changes are not yet saved to MongoDB.

The next development stage will connect the frontend to the existing Express backend using Axios.

## 14. Current Frontend Directory Structure

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 15. Development Status

The React user interface and state-based CRUD functionality are completed and tested.

The next stage is React–Express integration using Axios. This will replace the temporary in-memory student data with records retrieved from and stored in MongoDB through the existing backend APIs.

## 16. Choosing an HTTP Client: Fetch API vs Axios

A React application communicates with a backend server through HTTP requests. Two commonly used approaches are the native Fetch API and the Axios library.

Both can perform CRUD operations and communicate with REST APIs.

### 16.1 Fetch API

Fetch is a built-in browser API used to send HTTP requests and receive responses. It does not require any additional library installation.

Example – Retrieving student records:

```javascript
const response = await fetch(
    'http://localhost:5000/api/students'
)

if (!response.ok) {
    throw new Error('Failed to retrieve students')
}

const students = await response.json()
```

The Fetch API requires explicit response-status checking and JSON parsing.

### 16.2 Axios

Axios is an external JavaScript library used for HTTP communication.

Installation:

```bash
npm install axios
```

Example – Retrieving student records:

```javascript
import axios from 'axios'

const response = await axios.get(
    'http://localhost:5000/api/students'
)

const students = response.data
```

Axios automatically transforms JSON responses and rejects HTTP responses with unsuccessful status codes by default.

### 16.3 Comparison

| Feature | Fetch API | Axios |
|---|---|---|
| Type | Browser built-in API | External library |
| Installation | Not required | Required |
| JSON response handling | Manual parsing | Automatic transformation |
| HTTP error handling | Check response.ok | Rejects non-2xx responses by default |
| Interceptors | Not built in | Supported |
| Timeout configuration | AbortController | Built-in timeout option |
| CRUD operations | Supported | Supported |

### 16.4 Technology Selection for This Project

Both Fetch and Axios are suitable for integrating React with an Express backend.

For this Student Management System, Axios is selected as the HTTP client.

The reasons are:

1. Convenient handling of GET, POST, PUT and DELETE requests.
2. Automatic JSON request and response transformation.
3. Consistent error handling for unsuccessful HTTP responses.
4. Support for request and response interceptors.
5. Easier organization of API communication in a separate service module.

Fetch API has already been introduced and practised in the JavaScript Fundamentals module. Axios will now be used for the complete React–Express integration.

**Note:** Axios is selected for this project as a design choice, not because Fetch is incapable of performing the same operations.


## 17. Axios Service Layer

A separate service module was created to organize communication between the React frontend and Express backend.

File:

`src/services/studentService.js`

The module implements four functions:

| Function | HTTP method | Purpose |
|---|---|---|
| getStudents() | GET | Retrieve all students |
| addStudent() | POST | Add a new student |
| updateStudent() | PUT | Update an existing student |
| deleteStudent() | DELETE | Delete a student |

The backend API base URL is:

`http://localhost:5000/api/students`

Separating API operations from React components improves code organization and maintainability.

## 18. React–Express–MongoDB Integration

The frontend was connected to the existing Express backend using Axios.

The communication flow is:

React Components → App.jsx → studentService.js → Express REST API → Mongoose → MongoDB.

### 18.1 Retrieving Student Records

The useEffect hook calls the fetchStudents function when the application loads.

The getStudents service function sends a GET request to the backend.

The returned records are stored in React state and displayed in the student table.

### 18.2 Adding a Student

The StudentForm component collects student information.

On submission, the addStudent service function sends a POST request to the backend.

The backend validates the request and stores the student in MongoDB. The frontend then retrieves the updated student list.

### 18.3 Updating a Student

The user selects a student using the Edit button.

The existing student details are loaded into the form. On submission, the updateStudent service function sends a PUT request.

The MongoDB document is identified using its `_id`.

After successful updating, the frontend retrieves the latest student records.

### 18.4 Deleting a Student

The Delete button sends the selected student's MongoDB `_id` to the deleteStudent service function.

The backend deletes the corresponding document, and the frontend refreshes the student list.

### 18.5 MongoDB Document Identification

MongoDB automatically assigns a unique `_id` to each document.

The application uses:

- `rollNumber` for displaying and identifying students in the user interface.
- `_id` for database update and delete operations.

## 19. CORS Configuration

During frontend–backend integration, the browser blocked the actual POST request because the Express backend did not provide the required CORS response headers.

The frontend and backend were running on different origins:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

Although both use localhost, different port numbers make them different origins.

### 19.1 Installing CORS

The CORS package was installed in the backend:

```bash
npm install cors
```

### 19.2 Enabling CORS in Express

The following changes were made in `server.js`:

```javascript
const cors = require("cors");

app.use(cors());
```

The CORS middleware was placed before the application routes.

This allows the frontend to access the backend API during development.

### 19.3 CORS Preflight Request

For certain cross-origin requests, the browser first sends an OPTIONS request to check whether the actual request is permitted.

After enabling CORS, the browser was able to send the actual POST request successfully.

**Important:** CORS controls browser access to resources across origins. It is not a replacement for authentication or authorization.

## 20. Delete Confirmation

A confirmation dialog was added before deleting a student.

The JavaScript `window.confirm()` method displays a confirmation message.

```javascript
const confirmed = window.confirm(
    `Are you sure you want to delete ${student.name}?`
)

if (confirmed) {
    onDeleteStudent(student._id)
}
```

If the user selects Cancel, the deletion is not performed. If the user selects OK, the delete operation is sent to the backend.

This helps prevent accidental deletion of student records.

## 21. Frontend–Backend Integration Testing

The following operations were tested successfully:

| Test | Expected result | Status |
|---|---|---|
| Retrieve students | MongoDB records displayed | Passed |
| Add student | New record stored in MongoDB | Passed |
| Update student | Existing record modified | Passed |
| Delete confirmation – Cancel | Record retained | Passed |
| Delete confirmation – OK | Record deleted | Passed |
| Delete student | Updated list displayed | Passed |
| CORS integration | Browser requests permitted | Passed |

The React frontend and Express backend successfully communicate through Axios, and CRUD operations are performed on MongoDB records.

## 22. Current Frontend Development Status

The Student Management System frontend now includes:

1. React application setup using Vite.
2. Header, StudentForm and StudentList components.
3. Controlled form inputs and React state management.
4. Add, Edit and Delete operations.
5. Axios-based REST API communication.
6. Integration with the Express backend and MongoDB.
7. CORS configuration for frontend–backend communication.
8. Delete confirmation.
9. Loading and error handling for student retrieval.

The core frontend–backend integration is complete and has been tested successfully.