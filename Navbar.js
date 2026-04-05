import { Link, useNavigate } from "react-router-dom";

function Navbar({ setUser }) {
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    if (setUser) setUser(null);
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="navbar-brand">
        <span>🎓</span>
        Faculty Leave System
      </div>
      <div className="nav-box">
        {role === "Faculty" && (
          <>
            <Link to="/apply">📝 Apply Leave</Link>
            <Link to="/history">📋 Leave History</Link>
          </>
        )}
        {role === "Admin" && (
          <Link to="/admin">📊 Dashboard</Link>
        )}
        <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", marginLeft: "4px" }}>
          👤 {username}
        </span>
        <button className="nav-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;