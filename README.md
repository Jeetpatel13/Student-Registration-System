# Student Registration System

A full-stack web app for managing students, courses and enrolments, built with React, Express and MySQL.

## Screenshots

## Screenshots

<table>
  <tr>
    <td width="50%" align="center"><b>Home</b><br><img src="screenshots/home.jpeg" alt="Home page"></td>
    <td width="50%" align="center"><b>Create account</b><br><img src="screenshots/signup.jpeg" alt="Create account page"></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>Students</b><br><img src="screenshots/students.jpeg" alt="Students page"></td>
    <td width="50%" align="center"><b>Courses</b><br><img src="screenshots/courses.jpeg" alt="Courses page"></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>Enrolments</b><br><img src="screenshots/enrolment.jpeg" alt="Enrolments page"></td>
    <td width="50%"></td>
  </tr>
</table>

## Features

- Account creation and sign-in with bcrypt password hashing
- JWT authentication on all student, course and enrolment routes
- Add, edit and delete student records
- Add courses and enrol students in them
- Responsive layout for desktop and mobile

## Tech stack

| Layer    | Tools                           |
|----------|---------------------------------|
| Frontend | React, React Router, Vite, CSS  |
| Backend  | Node.js, Express                |
| Database | MySQL                           |
| Security | JSON Web Tokens, bcrypt         |

## Project structure

```text
backend/     Express API and database schema
frontend/    React app
screenshots/ Images used in this README
```

## Getting started

You need Node.js 22 or newer and MySQL.

1. Clone the repository:

   ```bash
   git clone https://github.com/Jeetpatel13/Student-Registration-System.git
   cd Student-Registration-System
   ```

2. Create the database:

   ```bash
   mysql -u root -p < backend/schema.sql
   ```

3. Start the API:

   ```bash
   cd backend
   cp .env.example .env   # add your database details and JWT secret
   npm install
   npm run dev
   ```

4. In a second terminal, from the project folder, start the website:

   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```

5. Open <http://localhost:5173>

## API overview

| Method      | Route               | Sign-in required |
|-------------|---------------------|------------------|
| POST        | `/api/signup`       | No               |
| POST        | `/api/signin`       | No               |
| GET         | `/api/users`        | Yes              |
| GET, POST   | `/api/students`     | Yes              |
| GET, PUT, DELETE | `/api/students/:id` | Yes         |
| GET, POST   | `/api/courses`      | Yes              |
| GET, POST   | `/api/enrollments`  | Yes              |

## Future improvements

- Role-based access, so only admins can change records (currently any signed-in user can)
- Editing and deleting courses and enrolments
- Automated tests

## Author

**Jeet Patel**: [Portfolio](https://pateljeet.com)
