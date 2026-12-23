import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/context";
import Field from "../components/Field";
import { apiFetch } from "../services/api";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      login(
        await apiFetch("/signin", {
          method: "POST",
          body: { email, password },
        }),
      );
      navigate("/students");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <form className="panel narrow" onSubmit={handleSubmit}>
      <h2>Sign in</h2>
      <Field
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Field
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Sign in</button>
      <p className="message" role="status">
        {message}
      </p>
    </form>
  );
}

export default Signin;
