import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/context";

function Logout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/signin", { replace: true });
  }

  return (
    <button type="button" className="secondary" onClick={handleLogout}>
      Sign out
    </button>
  );
}

export default Logout;
