import { useEffect, useState } from "react";
import Field from "../components/Field";
import { apiFetch } from "../services/api";

const emptyForm = { course_code: "", course_name: "", description: "" };

function Courses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const load = () =>
    apiFetch("/courses")
      .then(setCourses)
      .catch((e) => setMessage(e.message));

  useEffect(() => {
    apiFetch("/courses")
      .then(setCourses)
      .catch((e) => setMessage(e.message));
  }, []);

  const bind = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await apiFetch("/courses", { method: "POST", body: form });
      setMessage(data.message);
      setForm(emptyForm);
      load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      <h2>Courses</h2>
      <div className="split">
        <form className="panel" onSubmit={handleSubmit}>
          <h3>Add course</h3>
          <Field label="Course code" required {...bind("course_code")} />
          <Field label="Course name" required {...bind("course_name")} />
          <Field label="Description" {...bind("description")} />
          <button type="submit">Add course</button>
          <p className="message" role="status">
            {message}
          </p>
        </form>

        <div className="records">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Name</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.course_id}>
                  <td>{course.course_id}</td>
                  <td>{course.course_code}</td>
                  <td>{course.course_name}</td>
                  <td>{course.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!courses.length && (
            <p className="empty">No courses yet. Add one with the form.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default Courses;
