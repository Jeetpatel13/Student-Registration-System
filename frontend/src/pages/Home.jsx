import { Link } from "react-router-dom";
import { useAuth } from "../auth/context";

function Home() {
  const { token } = useAuth();

  return (
    <section className="intro">
      <h2>Keep students, courses and enrolments in one place</h2>
      <p>Add student records, set up courses and enrol students in them.</p>
      <Link className="button" to={token ? "/students" : "/signin"}>
        {token ? "View students" : "Sign in"}
      </Link>
    </section>
  );
}

export default Home;
