import bcrypt from "bcrypt";
import cors from "cors";
import "dotenv/config";
import express from "express";
import jwt from "jsonwebtoken";
import pool from "./config/db.js";
import verifyToken from "./middleware/verifyToken.js";

if (!process.env.JWT_SECRET) {
  throw new Error(
    "JWT_SECRET is missing. Copy .env.example to .env and fill it in.",
  );
}

const PORT = process.env.PORT || 3000;
const app = express();

const allowedOrigins = ["http://localhost:5173", process.env.CLIENT_URL].filter(
  Boolean,
);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Responds with 400 if any required field is empty
const required =
  (...fields) =>
  (req, res, next) => {
    const missing = fields.filter(
      (field) => !String(req.body?.[field] ?? "").trim(),
    );
    if (missing.length) {
      return res
        .status(400)
        .json({ message: `Missing: ${missing.join(", ")}` });
    }
    next();
  };

app.get("/", (req, res) => {
  res.json({ message: "Student Registration System API is running" });
});

// ---------- Public routes ----------
app.post("/api/signup", required("email", "password"), async (req, res) => {
  const { email, password } = req.body;
  if (String(password).length < 8) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters" });
  }
  const passwordHash = await bcrypt.hash(String(password), 10);
  // The role is set here, never taken from the request
  const [result] = await pool.execute(
    "INSERT INTO users (email, password_hash, role) VALUES (?, ?, 'student')",
    [email, passwordHash],
  );
  res
    .status(201)
    .json({
      message: "Account created. You can now sign in.",
      userId: result.insertId,
    });
});

app.post("/api/signin", required("email", "password"), async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await pool.execute(
    "SELECT user_id, email, password_hash, role FROM users WHERE email = ?",
    [email],
  );
  const user = rows[0];
  if (!user || !(await bcrypt.compare(String(password), user.password_hash))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const payload = { userId: user.user_id, email: user.email, role: user.role };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });
  res.json({ message: "Signin successful", token, user: payload });
});

// ---------- Everything below needs a valid token ----------
app.use("/api", verifyToken);

app.get("/api/users", async (req, res) => {
  const [rows] = await pool.execute("SELECT user_id, email, role FROM users");
  res.json(rows);
});

app.get("/api/students", async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM students");
  res.json(rows);
});

app.get("/api/students/:id", async (req, res) => {
  const [rows] = await pool.execute(
    "SELECT * FROM students WHERE student_id = ?",
    [req.params.id],
  );
  if (!rows.length)
    return res.status(404).json({ message: "Student not found" });
  res.json(rows[0]);
});

app.post(
  "/api/students",
  required("user_id", "first_name", "last_name"),
  async (req, res) => {
    const {
      user_id,
      first_name,
      last_name,
      phone = "",
      address = "",
    } = req.body;
    const [result] = await pool.execute(
      "INSERT INTO students (user_id, first_name, last_name, phone, address) VALUES (?, ?, ?, ?, ?)",
      [user_id, first_name, last_name, phone, address],
    );
    res
      .status(201)
      .json({ message: "Student added", studentId: result.insertId });
  },
);

app.put(
  "/api/students/:id",
  required("first_name", "last_name"),
  async (req, res) => {
    const { first_name, last_name, phone = "", address = "" } = req.body;
    const [result] = await pool.execute(
      "UPDATE students SET first_name = ?, last_name = ?, phone = ?, address = ? WHERE student_id = ?",
      [first_name, last_name, phone, address, req.params.id],
    );
    if (!result.affectedRows)
      return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student updated" });
  },
);

app.delete("/api/students/:id", async (req, res) => {
  const [result] = await pool.execute(
    "DELETE FROM students WHERE student_id = ?",
    [req.params.id],
  );
  if (!result.affectedRows)
    return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted" });
});

app.get("/api/courses", async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM courses");
  res.json(rows);
});

app.post(
  "/api/courses",
  required("course_code", "course_name"),
  async (req, res) => {
    const { course_code, course_name, description = "" } = req.body;
    const [result] = await pool.execute(
      "INSERT INTO courses (course_code, course_name, description) VALUES (?, ?, ?)",
      [course_code, course_name, description],
    );
    res
      .status(201)
      .json({ message: "Course added", courseId: result.insertId });
  },
);

app.get("/api/enrollments", async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM enrollments");
  res.json(rows);
});

app.post(
  "/api/enrollments",
  required("student_id", "course_id", "enrollment_date"),
  async (req, res) => {
    const { student_id, course_id, enrollment_date } = req.body;
    const [result] = await pool.execute(
      "INSERT INTO enrollments (student_id, course_id, enrollment_date) VALUES (?, ?, ?)",
      [student_id, course_id, enrollment_date],
    );
    res
      .status(201)
      .json({ message: "Student enrolled", enrollmentId: result.insertId });
  },
);

app.use((req, res) => {
  res.status(404).json({ message: "API endpoint not found" });
});

// Express 5 sends errors from async routes here. Details stay in the server log.
app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ message: "That record already exists" });
  }
  if (error.code === "ER_NO_REFERENCED_ROW_2") {
    return res
      .status(400)
      .json({ message: "That user, student or course does not exist" });
  }
  res
    .status(error.status || 500)
    .json({ message: "Something went wrong. Please try again." });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
