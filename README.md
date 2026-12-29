# Full Stack Development (FSD) – Lab Experiments

This repository contains the practical implementations of **Full Stack Development (FSD) Workshop-I** experiments using Node.js, Express.js, MongoDB, GraphQL, and related technologies.

Name: Shaurya Pratap Singh
Roll no: 2500321540168

B.Tech – Computer Science and Engineering (Data Science)  
ABES Engineering College, Ghaziabad

Course: FSD Workshop-I  
Course Code: 25VA351  
Semester: III  
Program: B.Tech

---

## Technologies Used

- Node.js
- JavaScript
- Express.js
- MongoDB
- Mongoose
- GraphQL
- HTTP Module
- File System (`fs`) Module
- Postman
- Git & GitHub

---

## List of Experiments

Experiment Description 

 Experiment 1 : Event Handling and Event Loop in Node.js |
 Experiment 2 : CRUD Operations on Files using the `fs` Module |
 Experiment 3 : Creating a Basic HTTP Server using `http.createServer()` |
 Experiment 4 :  Setting up a Basic GraphQL API |
 Experiment 5 : Creating GET, POST, PUT and DELETE Routes in Node.js |
 Experiment 6 : Express.js Server to Serve Multiple HTML Pages |
 Experiment 7 : Installing MongoDB and Creating `studentDB` Database with `students` Collection |
 Experiment 8 : MongoDB CRUD Operations on Student Records |
 Experiment 9 : Creating a REST API using Express.js and MongoDB |
 Experiment 10: Pushing the MongoDB and Express Project to GitHub |

---

 Experiment Details

### Experiment 1: Event Handling in Node.js

- Create a custom EventEmitter that triggers `greet` and `exit` events.
- Simulate DOM-like event handling in Node.js using the Events module.
- Visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.
- output:
  <img width="1319" height="811" alt="image" src="https://github.com/user-attachments/assets/fe8a8da8-03ac-406b-b1ba-71a3e8f55b1d" />


### Experiment 2: File System Operations

Perform CRUD operations on files using the Node.js File System (`fs`) module.

output:


### Experiment 3: HTTP Server

Create a basic HTTP server using `http.createServer()` that:
- Responds with "Hello World".
- Returns appropriate HTTP headers.
- Sets the HTTP status code.

### Experiment 4: GraphQL API

Set up a basic GraphQL API using GraphQL and Express.
output:


### Experiment 5: HTTP Routing

Create routes in Node.js to handle:
- GET requests
- POST requests
- PUT requests
- DELETE requests

### Experiment 6: Express.js Server with HTML Pages

Create an Express.js server that:
- Serves HTML files using the `fs` module.
- Implements `/`, `/about`, and `/contact` routes.
- Serves a separate HTML file for each route.

### Experiment 7: MongoDB Database Setup

- Install MongoDB locally or use MongoDB Atlas.
- Create a database named `studentDB`.
- Create a collection named `students`.
output:

### Experiment 8: MongoDB CRUD Operations

Perform the following operations on the `studentDB.students` collection:
- Insert 5 student records.
- Find all students older than 20.
- Update a student's age using `$set`.
- Delete one student record.
 output:
 <img width="1470" height="836" alt="Screenshot 2026-12-16 at 9 32 00 AM" src="https://github.com/user-attachments/assets/9bbfadc9-6e4f-4b44-9ea7-8d8c32ff029f" />


### Experiment 9: REST API using Express.js and MongoDB

Create a REST API with the following endpoints:

| HTTP Method | Endpoint | Functionality |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student by ID |

<img width="1470" height="956" alt="image" src="https://github.com/user-attachments/assets/bdaabc15-59ca-4346-85d9-59ea3f08623d" />


### Experiment 10: GitHub Repository Management

- Push the MongoDB and Express.js project to GitHub.
- Include a proper `README.md`.
- Include a `.gitignore` file.
- Maintain a clean folder structure.

---

## Tools Used

- **VS Code:** Code editor.
- **Terminal:** Running Node.js applications.
- **MongoDB Compass:** MongoDB database management.
- **Postman:** Testing REST APIs.
- **GitHub:** Version control and project hosting.

---

## Learning Outcomes

Through these experiments, I learned:

- Node.js architecture and event-driven programming.
- Asynchronous programming and event handling.
- File and directory operations using the `fs` module.
- HTTP server creation and request handling.
- Express.js routing and server-side development.
- GraphQL API development.
- MongoDB database management and CRUD operations.
- REST API development and testing using Postman.
- Git and GitHub for version control.