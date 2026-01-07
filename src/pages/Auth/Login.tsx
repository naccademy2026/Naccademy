import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 🔹 TEMPORARY MOCK LOGIN LOGIC - Paste your Postman token here
    if (email === "instructor@test.com" && password === "inst@123") {
      const mockUser = {
        // 👇 PASTE YOUR POSTMAN TOKEN HERE (replace the string below)
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjgsIm5hbWUiOiJOZXcgVXNlciIsImVtYWlsIjoibmV3dXNlckBleGFtcGxlLmNvbSIsInJvbGUiOiJpbnN0cnVjdG9yIiwiaWF0IjoxNzY3NzA1NjIyLCJleHAiOjE3Njc3OTIwMjJ9.haRCgNaQWTk-2Y5dlMRWw0KHbk1nb0WRiRpAG83YYBo",
        role: "INSTRUCTOR",
        userId: 1,
      };

      localStorage.setItem("token", mockUser.token);
      localStorage.setItem("role", mockUser.role);
      localStorage.setItem("userId", mockUser.userId.toString());

      navigate("/instructor/home");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.heading}>Instructor Login</h2>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.field}>
          <label>Email</label>
          <input
            type="email"
            placeholder="instructor@test.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Password</label>
          <input
            type="password"
            placeholder="123456"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;

/* 🔹 Simple Inline Styles (You can replace with CSS/Tailwind) */
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f6fa",
  },
  card: {
    width: "360px",
    padding: "24px",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "14px",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginTop: "6px",
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginBottom: "10px",
    textAlign: "center",
  },
};
