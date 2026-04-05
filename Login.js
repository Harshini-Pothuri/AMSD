import { useState } from "react";
import axios from "axios";

function Login({ setUser }) {
  const [role, setRole] = useState("Faculty");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/login", { username, password, role });
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("role", res.data.role);
      setUser(res.data);
    } catch (err) {
      if (err.response && err.response.data.message === "Invalid role selected") {
        setError("Wrong role selected! Please select the correct role.");
      } else {
        setError("Invalid username or password. Please try again.");
      }
    }
  };

  return (
    <div className="login-page">

      {/* LEFT SIDE — illustration & branding */}
      <div className="login-left">
        <div className="login-illustration">🎓</div>
        <div className="login-brand">
          <h1>Faculty Leave<br />Management System</h1>
          <p>A seamless portal for faculty to apply, track, and manage leave requests with HOD approval.</p>
        </div>
        <div className="login-features">
          <div className="login-feature-item">
            <span>📋</span>
            <span>Apply & track leave requests</span>
          </div>
          <div className="login-feature-item">
            <span>✅</span>
            <span>HOD approval workflow</span>
          </div>
          <div className="login-feature-item">
            <span>💰</span>
            <span>Automatic salary deduction tracking</span>
          </div>
          <div className="login-feature-item">
            <span>📊</span>
            <span>Admin dashboard & analytics</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — login form */}
      <div className="login-right">
        <div className="login-form-box">
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to your account to continue</p>

          {error && <div className="error-box">⚠️ {error}</div>}

          <div className="form-group">
            <label>Login As</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Faculty</option>
              <option>Admin</option>
            </select>
          </div>

          <div className="form-group">
            <label>Username / ID</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Sign In →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;