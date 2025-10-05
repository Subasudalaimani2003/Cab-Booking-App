import React, { useState } from "react";
import axios from "axios";

const UserLogin = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", { email, password });
      alert(res.data.message);
      setUser(res.data.user);
    } catch(err){
      alert(err.response.data.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>User Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required /><br/><br/>
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required /><br/><br/>
      <button type="submit">Login</button>
    </form>
  );
};

export default UserLogin;
