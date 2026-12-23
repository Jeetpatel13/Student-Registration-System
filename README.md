# Student Registration System

A full-stack web app for managing students, courses and enrolments.

## Features
- Account creation and sign-in with hashed passwords (bcrypt)
- JWT-protected API
- Add, edit and delete student records
- Create courses and enrol students in them

## Tech stack
React, React Router, Vite, Node.js, Express, MySQL

## Run it locally
You need Node.js 22 or newer and MySQL.

1. Create the database: `mysql -u root -p < backend/schema.sql`
2. Start the API:
   ```bash
   cd backend
   cp .env.example .env   # then edit .env
   npm install
   npm run dev
   ```
3. In a second terminal, start the website:
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

## Known limitations
- Any signed-in user can view and change all records. Role-based access is not implemented yet.
