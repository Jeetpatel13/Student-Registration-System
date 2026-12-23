import { useEffect, useState } from "react";
import Field from "../components/Field";
import { apiFetch } from "../services/api";

const emptyForm = {
  user_id: "",
  first_name: "",
  last_name: "",
  phone: "",
  address: "",
};

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  const load = () =>
    apiFetch("/students")
      .then(setStudents)
      .catch((e) => setMessage(e.message));

  useEffect(() => {
    apiFetch("/students")
      .then(setStudents)
      .catch((e) => setMessage(e.message));
  }, []);

  // Connects an input to one key of the form
  const bind = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  function reset() {
    setForm(emptyForm);
    setEditId(null);
  }

  function handleEdit(student) {
    setEditId(student.student_id);
    setForm({
      user_id: student.user_id,
      first_name: student.first_name,
      last_name: student.last_name,
      phone: student.phone ?? "",
      address: student.address ?? "",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await apiFetch(
        editId ? `/students/${editId}` : "/students",
        {
          method: editId ? "PUT" : "POST",
          body: form,
        },
      );
      setMessage(data.message);
      reset();
      load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.first_name} ${student.last_name}?`))
      return;
    try {
      const data = await apiFetch(`/students/${student.student_id}`, {
        method: "DELETE",
      });
      setMessage(data.message);
      if (editId === student.student_id) reset();
      load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      <h2>Students</h2>
      <div className="split">
        <form className="panel" onSubmit={handleSubmit}>
          <h3>{editId ? "Edit student" : "Add student"}</h3>
          <Field
            label="User ID"
            type="number"
            min="1"
            required
            disabled={Boolean(editId)}
            {...bind("user_id")}
          />
          <Field label="First name" required {...bind("first_name")} />
          <Field label="Last name" required {...bind("last_name")} />
          <Field label="Phone" type="tel" {...bind("phone")} />
          <Field label="Address" {...bind("address")} />
          <button type="submit">
            {editId ? "Save changes" : "Add student"}
          </button>
          {editId && (
            <button type="button" className="secondary" onClick={reset}>
              Cancel
            </button>
          )}
          <p className="message" role="status">
            {message}
          </p>
        </form>

        <div className="records">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>User ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.student_id}>
                  <td>{student.student_id}</td>
                  <td>{student.user_id}</td>
                  <td>
                    {student.first_name} {student.last_name}
                  </td>
                  <td>{student.phone}</td>
                  <td>{student.address}</td>
                  <td className="actions">
                    <button
                      className="secondary"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="danger"
                      onClick={() => handleDelete(student)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!students.length && (
            <p className="empty">No students yet. Add one with the form.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default Students;
