import { useState } from "react";
import Field from "../components/Field";
import { apiFetch } from "../services/api";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await apiFetch("/signup", {
        method: "POST",
        body: { email, password },
      });
      setMessage(data.message);
      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <form className="panel narrow" onSubmit={handleSubmit}>
      <h2>Create account</h2>
      <Field
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Field
        label="Password (8 characters or more)"
        type="password"
        minLength={8}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Create account</button>
      <p className="message" role="status">
        {message}
      </p>
    </form>
  );
}

export default Signup;
