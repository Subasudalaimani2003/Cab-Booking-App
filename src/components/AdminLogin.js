import React, { useState } from "react";
import axios from "axios";

const AdminLogin = ({ setLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", { username, password });
      if(res.data.success){
        alert(res.data.message);
        setLoggedIn(true);
      }
    } catch (err) {
      alert("Invalid username or password");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{textAlign: "center", marginTop: "50px"}}>
      <h2>Admin Login</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required /><br/><br/>
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required /><br/><br/>
      <button type="submit">Login</button>
    </form>
  );
};

export default AdminLogin;
