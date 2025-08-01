import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import axios from "axios";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  async function handleLogin() {
    if (!username || !password) {
      alert("Please fill in both fields.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/signin", 
        {
          username,
          password
        }
      );

      const { token, message } = response.data;

      alert(message || "Login successful!");
      localStorage.setItem("token", token);

      navigate("/");
    } catch (error) {
      const backendError = error.response?.data?.error || "Something went wrong!";
      console.error("Login error:", backendError);
      alert(`Login failed: ${backendError}`);
    }
  }

  function handleSignUpRedirect() {
    navigate("/signup"); 
  }

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have an account?{" "}
        <span 
          style={{ cursor: "pointer", color: "green", textDecoration: "underline" }} 
          onClick={handleSignUpRedirect}
        >
          Sign up
        </span>
      </p>
    </div>
  );
};

export default Login;
