# User Management & Task Tracker API

## Tech Stack

- Node.js
- Express
- Prisma ORM
- SQLite
- JWT Authentication

---

## Setup

Clone the repository.

Install dependencies:

npm install

---

## Environment Variables

Create `.env`

JWT_SECRET=your_secret_key
PORT=3000

---

## Run Server

npm run dev

Server runs at:

http://localhost:3000

---

## Run Tests

npm test

---

## API Endpoints

### Register

POST /auth/register

Example request:

{
 "email":"user@example.com",
 "password":"123456"
}

---

### Login

POST /auth/login

Response:

{
 "token":"JWT_TOKEN"
}

---

### Create Task

POST /tasks

Header:

Authorization: Bearer TOKEN

Body:

{
 "title":"Complete assignment",
 "description":"Finish backend API"
}

---

### Get Tasks

GET /tasks

Header:

Authorization: Bearer TOKEN

---

### Update Task

PUT /tasks/:id

Body:

{
 "status":"COMPLETED"
}

---

### Delete Task

DELETE /tasks/:id

---

## Security Features

- Password hashing using bcrypt
- JWT authentication
- Role based access control
- Environment variables for secrets