import { useState } from "react";
import Dashboard from "./Dashboard";


function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration successful!");
        setShowLogin(true);
      } else {
        setMessage(data.detail || "Registration failed.");
      }
    } catch (error) {
      setMessage("Network error occurred.");
    }
  };

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Login successful!");
        setShowDashboard(true);
      } else {
        setMessage(data.detail || "Invalid credentials.");
      }
    } catch (error) {
      setMessage("Network error occurred.");
    }
  };

  if (showDashboard) {
    return <Dashboard />;
  }

  return (
    <div>
      <h1>🌍 EarthMind</h1>

      <h2>{showLogin ? "Login" : "Register"}</h2>

      {message && <h3>{message}</h3>}

      <form onSubmit={showLogin ? loginUser : registerUser}>

        {!showLogin && (
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <br />
        <br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">
          {showLogin ? "Login" : "Register"}
        </button>

      </form>

      <br />

      <button
        onClick={() => {
          setShowLogin(!showLogin);
          setMessage("");
        }}
      >
        {showLogin ? "Go to Register" : "Go to Login"}
      </button>
    </div>
  );
}

export default App;