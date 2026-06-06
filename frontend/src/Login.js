import React, { useState } from "react";
import axios from "axios";

function Login({ setIsLoggedIn }) {
  const [isRegister, setIsRegister] = useState(false);

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "Student"
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        user
      );

      alert(res.data.message);
    } catch (error) {
      alert("Registration Failed");
    }
  };

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: user.email,
          password: user.password
        }
      );

      alert(res.data.message);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      setIsLoggedIn(true);
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="container">

      <h1>Secure Attendance</h1>

      <button onClick={() => setIsRegister(false)}>
        Login
      </button>

      <button onClick={() => setIsRegister(true)}>
        Register
      </button>

      {isRegister && (
        <>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
          />

          <select
            name="role"
            onChange={handleChange}
          >
            <option>Student</option>
            <option>Faculty</option>
            <option>Admin</option>
          </select>
        </>
      )}

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        onChange={handleChange}
      />

      {isRegister ? (
        <button onClick={registerUser}>
          Register with SHA-256
        </button>
      ) : (
        <button onClick={loginUser}>
          Login
        </button>
      )}

    </div>
  );
}

export default Login;