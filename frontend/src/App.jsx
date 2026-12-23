import { NavLink, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/context";
import ProtectedRoute from "./auth/ProtectedRoute";
import Logout from "./components/Logout";
import Courses from "./pages/Courses";
import Enrolments from "./pages/Enrolments";
import Home from "./pages/Home";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import Students from "./pages/Students";

const protect = (page) => <ProtectedRoute>{page}</ProtectedRoute>;

function App() {
  const { token } = useAuth();

  return (
    <>
      <header>
        <div className="bar">
          <h1>Student Registration System</h1>
          <nav>
            <NavLink to="/">Home</NavLink>
            {token ? (
              <>
                <NavLink to="/students">Students</NavLink>
                <NavLink to="/courses">Courses</NavLink>
                <NavLink to="/enrollments">Enrolments</NavLink>
                <Logout />
              </>
            ) : (
              <>
                <NavLink to="/signin">Sign in</NavLink>
                <NavLink to="/signup">Create account</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/students" element={protect(<Students />)} />
          <Route path="/courses" element={protect(<Courses />)} />
          <Route path="/enrollments" element={protect(<Enrolments />)} />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
