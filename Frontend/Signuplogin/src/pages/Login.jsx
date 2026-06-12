import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const navigate = useNavigate();

 const handleLogin = async () => {
  try {
    const response = await axios.post(
 "http://localhost:5000/api/auth/login",
      {
      email,
     password,
      }
    );

    console.log(response.data);

  
if (response.data.token) {
   localStorage.setItem("token", response.data.token);
  navigate("/home");
  } else {
   alert("Login failed");
    }

  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Login failed");
  }
};

  return (
  <div className="authContainer">
<div className="authBox">
<input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

<input
        type="password"
        placeholder="Password"
value={password}
        onChange={(e) =>
  setPassword(e.target.value)
        }
      />

<button onClick={handleLogin}>
     Login
   </button>

    </div>
    </div>
  );
};

export default Login;