import { useEffect, useState } from "react";
import Field from "../components/Field";
import { apiFetch } from "../services/api";

const emptyForm = { student_id: "", course_id: "", enrollment_date: "" };
const loadAll = () =>
  Promise.all([
    apiFetch("/enrollments"),
    apiFetch("/students"),
    apiFetch("/courses"),
  ]);

function Enrolments() {
  const [[enrolments, students, courses], setData] = useState([[], [], []]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadAll()
      .then(setData)
      .catch((e) => setMessage(e.message));
  }, []);

  const bind = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  const studentName = (id) => {
    const s = students.find((item) => item.student_id === id);
    return s ? `${s.first_name} ${s.last_name}` : `Student ${id}`;
  };
  const courseName = (id) => {
    const c = courses.find((item) => item.course_id === id);
    return c ? `${c.course_code} ${c.course_name}` : `Course ${id}`;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await apiFetch("/enrollments", {
        method: "POST",
        body: form,
      });
      setMessage(data.message);
      setForm(emptyForm);
      setData(await loadAll());
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      <h2>Enrolments</h2>
      <div className="split">
        <form className="panel" onSubmit={handleSubmit}>
          <h3>Enrol a student</h3>
          <label className="field">
            <span>Student</span>
            <select required {...bind("student_id")}>
              <option value="">Choose a student</option>
              {students.map((s) => (
                <option key={s.student_id} value={s.student_id}>
                  {studentName(s.student_id)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Course</span>
            <select required {...bind("course_id")}>
              <option value="">Choose a course</option>
              {courses.map((c) => (
                <option key={c.course_id} value={c.course_id}>
                  {courseName(c.course_id)}
                </option>
              ))}
            </select>
          </label>
          <Field
            label="Enrolment date"
            type="date"
            required
            {...bind("enrollment_date")}
          />
          <button type="submit">Enrol student</button>
          <p className="message" role="status">
            {message}
          </p>
        </form>

        <div className="records">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {enrolments.map((item) => (
                <tr key={item.enrollment_id}>
                  <td>{studentName(item.student_id)}</td>
                  <td>{courseName(item.course_id)}</td>
                  <td>{item.enrollment_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!enrolments.length && (
            <p className="empty">
              No enrolments yet. Enrol a student with the form.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Enrolments;
