# Student Management API

A RESTful API built with Node.js and Express for managing students and users, with JWT-based authentication and role-based access control.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Express.js 5 |
| Database | MongoDB + Mongoose |
| Authentication | JSON Web Tokens (jsonwebtoken) |
| Password Hashing | bcrypt |
| Request Validation | AJV (JSON Schema) |
| Security Headers | Helmet |
| Templating | EJS |
| Config Management | node-config |

---

## Prerequisites

- Node.js (v18+)
- MongoDB running locally on port `27017`
- nodemon (installed globally or via devDependencies)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the JWT secret

Edit `config/default.json` and set a strong secret:

```json
{
  "jwtsec": "your_secret_key_here"
}
```

For production, set the `jwtsecvar` environment variable instead — it overrides the default via `config/custom-environment-varibles.json`.

### 3. Start the server

```bash
npm start
```

The server starts on `http://localhost:3000` by default. Set the `PORT` environment variable to use a different port.

---

## API Endpoints

### Auth

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/login` | Log in and receive a JWT | No |

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "secret"
}
```

**Response:** JWT returned in the `x-auth-token` response header.

---

### Users

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/users` | Register a new user | No |

**Request body:**
```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response:** User object + JWT in `x-auth-token` header.

---

### Students

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/api/students` | Get all students | No |
| GET | `/api/students/:id` | Get a student by MongoDB ID | No |
| POST | `/api/students` | Add a new student | Yes (Admin) |
| PUT | `/api/students/:id` | Update a student | Yes (Admin) |
| DELETE | `/api/students/:id` | Delete a student | Yes (Admin) |

**Student object:**
```json
{
  "name": "Alice",
  "dept": "SD",
  "id": 1
}
```

---

### Admin

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| PUT | `/api/admin/:id` | Promote a user to admin | Yes (Admin) |

---

## Authentication

Protected routes require a valid JWT in the request header:

```
x-auth-token: <your_token>
```

Tokens are issued on login (`POST /api/login`) and registration (`POST /api/users`). Admin-only routes additionally check the `isAdmin` flag embedded in the token payload.

---

## Project Structure

```
├── app.js                  # App entry point, middleware & route setup
├── index.js                # UMD module definition
├── config/
│   ├── default.json        # Default config (JWT secret)
│   ├── development.json    # Development overrides
│   ├── production.json     # Production overrides
│   └── custom-environment-varibles.json  # Env var mappings
├── controllers/
│   └── StudentController.js
├── middlewares/
│   ├── AuthMWRPermission.js    # JWT verification + admin check
│   ├── AuthValidatorMWR.js     # Login request validation
│   ├── UserValidatorMWR.js     # Registration request validation
│   ├── StudentValidatorMWR.js  # Student data validation
│   ├── Async.js                # Async error wrapper
│   └── ErrorMW.js              # Global error handler
├── models/
│   ├── UserModel.js
│   └── StudentModel.js
├── routes/
│   ├── auth.js
│   ├── User.js
│   ├── Students.js
│   └── Admin.js
├── util/
│   ├── AuthValidator.js        # AJV schema — login
│   ├── UsersValidator.js       # AJV schema — registration
│   └── StudentsValidator.js    # AJV schema — student
├── templates/                  # EJS templates
└── public/                     # Static assets
```

---

## Validation Rules

| Field | Rule |
|---|---|
| User `name` | Starts with capital letter, letters only |
| User `email` | Valid email format |
| User `password` | Minimum 5 characters (registration), 6 (login) |
| Student `name` | Starts with capital letter, letters only |
| Student `dept` | 2–3 characters |

---

## Error Handling

- `400` — Invalid input or credentials
- `401` — Missing or invalid JWT / insufficient permissions
- `403` — Request body failed schema validation
- `404` — Resource not found
- `500` — Internal server error (logged to console)

Unhandled exceptions and unhandled promise rejections are caught globally and cause a clean `process.exit(1)`.

---

## Author

Muhammad Osama
