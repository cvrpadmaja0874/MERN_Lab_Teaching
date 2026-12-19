# Development Environment Setup

## 1. Introduction

This document describes the software installation and environment configuration required to develop the Student Management System using the MERN stack.

The application is developed using Node.js, Express.js, MongoDB, React.js and related technologies.

## 2. Development Environment

The following software and tools are used in this project.

| Software / Tool | Version / Details | Purpose |
|---|---|---|
| Operating System | Windows 64-bit | Development platform |
| Node.js | v24.18.0 | JavaScript runtime |
| npm | 11.16.0 | Package management |
| Git | 2.46.0 | Version control |
| Visual Studio Code | Installed | Code editor |
| MongoDB Community Server | 8.0.x | NoSQL database server |
| MongoDB Shell | 2.14.4 | MongoDB command-line interface |
| MongoDB Compass | Installed with the MongoDB setup | Graphical database interface |

## 3. Node.js and npm Verification

Node.js and npm are required to execute JavaScript applications and install project dependencies.

Verify the installation using:

```bash
node --version
npm --version
```

Expected versions:

```text
v24.18.0
11.16.0
```

## 4. Git Verification

Git is used to manage project source code and maintain version history.

Verify the installation:

```bash
git --version
```

## 5. MongoDB Community Server Installation

MongoDB Community Server is installed as a Windows service.

The following configuration is used:

| Setting | Configuration |
|---|---|
| Service Name | MongoDB |
| Service Account | Network Service |
| Installation Drive | E: |
| Data Directory | E:\MongoDB\data |
| Log Directory | E:\MongoDB\log |

### 5.1 Verify MongoDB Service

1. Open Windows Start.
2. Search for `services.msc`.
3. Locate the MongoDB service.
4. Verify that its status is Running.

The MongoDB service must be running before connecting through MongoDB Shell or the Node.js application.

## 6. MongoDB Shell Installation

MongoDB Shell (mongosh) is installed separately.

Version used: 2.14.4.

The downloaded ZIP package is extracted to:

```text
E:\MongoDB\mongosh-2.14.4-win32-x64\
```

The executable is located inside the `bin` directory.

### 6.1 Configure Windows PATH

Add the following directory to the User Path environment variable:

```text
E:\MongoDB\mongosh-2.14.4-win32-x64\bin
```

Open a new terminal and verify:

```bash
mongosh --version
```

Expected output:

```text
2.14.4
```

## 7. Verify MongoDB Connection

Open Git Bash and execute:

```bash
mongosh
```

MongoDB Shell connects to the local MongoDB Server using the default connection address:

```text
mongodb://127.0.0.1:27017
```

Display the available databases:

```javascript
show dbs
```

Select the project database:

```javascript
use student_db
```

Verify the current database:

```javascript
db
```

Expected output:

```text
student_db
```

## 8. Verify Database Operations

Insert a sample student document:

```javascript
db.students.insertOne({
    name: "Ananya Rao",
    rollNumber: "23CSE101",
    course: "CSE",
    year: 3
})
```

Retrieve the inserted document:

```javascript
db.students.find()
```

This verifies that MongoDB can create a collection, store a document and retrieve it.

## 9. Troubleshooting

### 9.1 MongoDB Shell Command Not Found

If the following command fails:

```bash
mongosh --version
```

Check whether the MongoDB Shell `bin` directory has been added to the Windows PATH variable.

Open a new terminal after modifying PATH.

### 9.2 MongoDB Connection Failure

If MongoDB Shell cannot connect:

1. Open Windows Services.
2. Check whether the MongoDB service is running.
3. Start the service if it is stopped.
4. Retry the connection using:

```bash
mongosh
```

### 9.3 npm SSL Certificate Error

During package installation, an SSL certificate error (`SELF_SIGNED_CERT_IN_CHAIN`) was encountered on the original network.

Package installation succeeded using a mobile hotspot.

The npm SSL verification setting was retained:

```bash
npm config get strict-ssl
```

Expected output:

```text
true
```

Do not disable SSL verification as a workaround.

## 10. Environment Setup Status

The following environment components have been installed and verified:

1. Node.js and npm.
2. Git.
3. Visual Studio Code.
4. MongoDB Community Server.
5. MongoDB Shell.
6. MongoDB Windows service.
7. Local MongoDB database connection.