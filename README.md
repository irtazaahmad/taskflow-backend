# \<p align="center">TaskFlow Backend API\</p>

\<p align="center"> \<img src="[https://nestjs.com/img/logo-small.svg](https://nestjs.com/img/logo-small.svg)" width="90" alt="TaskFlow Backend" /> \</p>

\<p align="center"> A secure REST API for personal task management, built with NestJS, TypeScript and MongoDB. \</p>

\<p align="center"> \<img src="[https://img.shields.io/badge/NestJS-Framework-E0234E?logo=nestjs&logoColor=white](https://img.shields.io/badge/NestJS-Framework-E0234E?logo=nestjs&logoColor=white)" alt="NestJS" /> \<img src="[https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript&logoColor=white)" alt="TypeScript" /> \<img src="[https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)" alt="MongoDB" /> \<img src="[https://img.shields.io/badge/Mongoose-ODM-880000?logo=mongoose&logoColor=white](https://img.shields.io/badge/Mongoose-ODM-880000?logo=mongoose&logoColor=white)" alt="Mongoose" /> \<img src="[https://img.shields.io/badge/JWT-Authentication-black?logo=jsonwebtokens&logoColor=white](https://img.shields.io/badge/JWT-Authentication-black?logo=jsonwebtokens&logoColor=white)" alt="JWT" /> \</p>

\<p align="center"> \<img src="[https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white)" alt="Node.js" /> \<img src="[https://img.shields.io/badge/REST-API-02569B](https://img.shields.io/badge/REST-API-02569B)" alt="REST API" /> \<img src="[https://img.shields.io/badge/Status-In%20Development-orange](https://img.shields.io/badge/Status-In%20Development-orange)" alt="Development status" /> \</p>

---

## Overview

TaskFlow is a task management application that allows users to register, authenticate, and securely manage their personal tasks.

Each user has access only to their own tasks through JWT-protected API endpoints.

## Features

- **User Authentication**
  - User registration
  - User login
  - Password hashing using bcrypt
  - JWT-based authentication
  - Protected API endpoints

- **Task Management**
  - Create tasks
  - Retrieve all personal tasks
  - Retrieve a task by ID
  - Update tasks
  - Delete tasks

- **Security & Validation**
  - User-specific task ownership
  - Prevent unauthorized access to other users' tasks
  - Request validation using DTOs
  - MongoDB ObjectId validation
  - Duplicate email protection
  - Email normalization
  - Secure password storage

## Tech Stack

| Technology        | Purpose                 |
| ----------------- | ----------------------- |
| NestJS            | Backend framework       |
| TypeScript        | Programming language    |
| MongoDB           | Database                |
| Mongoose          | MongoDB object modeling |
| JWT               | Authentication          |
| Passport.js       | Authentication strategy |
| bcryptjs          | Password hashing        |
| class-validator   | Request validation      |
| class-transformer | Data transformation     |

## Project Structure

```text
backend/
├── src/
│   ├── auth/
│   │   ├── dto/
│   │   ├── guards/
│   │   ├── strategies/
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   └── auth.service.ts
│   │
│   ├── common/
│   │   └── pipes/
│   │
│   ├── tasks/
│   │   ├── dto/
│   │   ├── interfaces/
│   │   ├── schemas/
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   └── tasks.service.ts
│   │
│   ├── users/
│   │   ├── dto/
│   │   ├── schemas/
│   │   ├── users.controller.ts
│   │   ├── users.module.ts
│   │   └── users.service.ts
│   │
│   ├── app.module.ts
│   ├── app.controller.ts
│   ├── app.service.ts
│   └── main.ts
│
├── test/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Community Server
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/irtazaahmad/taskflow-backend.git
```

Navigate to the project directory:

```bash
cd taskflow-backend
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the backend root directory.

Use `.env.example` as a reference.

```env
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=3600
```

**Important:** Never commit your actual `.env` file or expose your JWT secret.

Make sure MongoDB is running and your database connection configuration in the application points to your MongoDB instance.

### Running the Application

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

The API runs at:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint         | Description                    | Access    |
| ------ | ---------------- | ------------------------------ | --------- |
| POST   | `/auth/register` | Register a new user            | Public    |
| POST   | `/auth/login`    | Log in                         | Public    |
| GET    | `/auth/profile`  | Get authenticated user profile | Protected |

### Tasks

| Method | Endpoint     | Description        | Access    |
| ------ | ------------ | ------------------ | --------- |
| POST   | `/tasks`     | Create a task      | Protected |
| GET    | `/tasks`     | Get personal tasks | Protected |
| GET    | `/tasks/:id` | Get a task by ID   | Protected |
| PATCH  | `/tasks/:id` | Update a task      | Protected |
| DELETE | `/tasks/:id` | Delete a task      | Protected |

### Authentication

Protected endpoints require a JWT access token.

Include the token in the Authorization header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Requests

**Register a user**

`POST /auth/register`

```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "Password123"
}
```

**Log in**

`POST /auth/login`

```json
{
  "email": "alice@example.com",
  "password": "Password123"
}
```

**Create a task**

`POST /tasks`

```json
{
  "title": "Complete backend development"
}
```

The authenticated user's ID is automatically associated with the task.

## Authorization and Data Ownership

TaskFlow implements user-specific task ownership.

- Users can only retrieve their own tasks.
- Users cannot access another user's tasks by ID.
- Users cannot update another user's tasks.
- Users cannot delete another user's tasks.
- Unauthenticated requests to protected endpoints are rejected.

## Validation and Error Handling

The API uses NestJS ValidationPipe and class-validator to validate incoming requests.

Common HTTP status codes:

| Status | Meaning                           |
| ------ | --------------------------------- |
| 200    | Request successful                |
| 201    | Resource created                  |
| 400    | Bad request / validation error    |
| 401    | Unauthorized                      |
| 404    | Resource not found                |
| 409    | Conflict, such as duplicate email |

## Testing

TypeScript compilation check:

```bash
npx tsc --noEmit
```

Run unit tests:

```bash
npm run test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## Future Improvements

- React frontend integration
- Task filtering and pagination
- Task priority and due dates
- API documentation using Swagger
- Automated testing
- Production deployment

## Author

**Irtaza Ahmad**

GitHub: [@irtazaahmad](https://github.com/irtazaahmad)

## License

This project is currently a personal learning project.
