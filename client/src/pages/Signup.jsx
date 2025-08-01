import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleSignup() {
    if (!username || !password) {
      alert("Please fill in both fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/v1/signup", {
          username,
          password
        },
      );

      const { message } = response.data;
      alert(message || "Signup successful!");

      navigate("/login");
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Signup failed.";
      console.error("Signup error:", errorMsg);
      alert(errorMsg);
    }
  }

  function handleLoginRedirect() {
    navigate('/login');
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div>
        <button onClick={handleSignup}>Signup</button>
        <p>
          Already have an account?{" "}
          <span style={{ cursor: "pointer", color: "blue" }} onClick={handleLoginRedirect}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
