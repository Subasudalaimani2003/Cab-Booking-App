import React, { useState } from "react";
import axios from "axios";

const UserRegister = ({ setUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/register", { name, email, password });
      alert(res.data.message);
      setUser({ name, email });
    } catch(err){
      alert(err.response.data.message);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <h2>User Registration</h2>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required /><br/><br/>
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required /><br/><br/>
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required /><br/><br/>
      <button type="submit">Register</button>
    </form>
  );
};

export default UserRegister;
