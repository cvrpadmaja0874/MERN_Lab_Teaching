# Student Management System

## 1. Project Overview

The Student Management System is a full-stack web application developed using the MERN Stack (MongoDB, Express.js, React.js and Node.js).

The application is designed to manage student information through a web-based interface. It demonstrates how a React frontend communicates with a Node.js and Express backend through REST APIs, with MongoDB used for persistent data storage.

This project serves as the first complete reference application in the MERN Stack Development Laboratory.

## 2. Objectives

1. Understand the architecture of a MERN Stack application.
2. Develop backend services using Node.js and Express.js.
3. Design and manage student records using MongoDB.
4. Implement RESTful APIs for student management.
5. Develop a frontend using React.js.
6. Integrate the frontend with backend APIs.
7. Perform application testing and debugging.

## 3. Features

The application will provide the following features:

### Student Management

- Add new student records.
- View all student records.
- View individual student details.
- Update existing student information.
- Delete student records.

### Application Features

- RESTful API-based communication.
- MongoDB database integration.
- Input validation and error handling.
- Responsive React-based user interface.
- API testing using Postman.

Additional features may be introduced as development progresses.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling |
| JavaScript | Application programming |
| React.js | Frontend development |
| Vite | Frontend tooling |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Object Data Modelling |
| Postman | API testing |
| Git and GitHub | Version control |

## 5. Application Architecture

The application follows a three-layer architecture:

1. **Presentation Layer:** React frontend through which users interact with the application.
2. **Application Layer:** Node.js and Express.js backend that handles requests, business logic and REST APIs.
3. **Data Layer:** MongoDB database accessed through Mongoose.

```text
+---------------------------+
|       User / Browser      |
+---------------------------+
             |
             v
+---------------------------+
|       React Frontend      |
|       (Vite)              |
+---------------------------+
             |
          HTTP/REST
             |
             v
+---------------------------+
|   Node.js + Express.js    |
|       Backend             |
+---------------------------+
             |
          Mongoose
             |
             v
+---------------------------+
|        MongoDB            |
|        Database           |
+---------------------------+
```

## 6. Project Directory Structure

```text
01-Student-Management/
│
├── backend/
│
├── frontend/
│
├── database/
│
├── testing/
│
├── documentation/
│
└── README.md
```

Each directory will contain the corresponding application source code, database resources, testing resources or documentation.

## 7. Prerequisites

Before running the application, ensure that the following are installed:

1. Node.js and npm.
2. MongoDB Community Server or MongoDB Atlas.
3. MongoDB Shell (mongosh).
4. Visual Studio Code or another suitable editor.
5. Postman.

## 8. Application Setup

The application setup instructions will be added after the backend and frontend implementations are completed and tested.

The complete setup guide will explain:

- Backend dependency installation.
- Database configuration.
- Environment variable configuration.
- Backend execution.
- Frontend dependency installation.
- Frontend execution.
- API testing.

## 9. Testing

The backend REST APIs will be tested using Postman.

The complete application will be tested for:

- Student creation.
- Retrieving student records.
- Updating student records.
- Deleting student records.
- Input validation.
- Error handling.
- Frontend and backend integration.

## 10. Learning Outcomes

After completing this project, students should be able to:

1. Explain the architecture of a MERN Stack application.
2. Create backend applications using Node.js and Express.js.
3. Design MongoDB collections and interact with them using Mongoose.
4. Develop and test REST APIs.
5. Build React components and forms.
6. Integrate React applications with backend services.
7. Implement complete CRUD functionality in a full-stack application.

## 11. Development Status

**Current status:** Project setup and backend development in progress.

This README will be updated as the application develops.