import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [role, setRole] = useState(""); // "user" or "admin"
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    from: "",
    to: "",
  });

  const locations = ["Tirunelveli", "Madurai", "Chennai", "Coimbatore", "Bangalore"];

  // Handle login
  const handleLogin = () => {
    if (loginData.username.toLowerCase() === "admin") {
      setRole("admin");
    } else {
      setRole("user");
    }
  };

  // Fetch bookings (admin)
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bookings");
      setBookings(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching bookings");
    }
  };

  useEffect(() => {
    if (role === "admin") fetchBookings();
  }, [role]);

  // Submit booking (user)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/bookings", formData);
      alert("Booking submitted!");
      setFormData({ name: "", date: "", time: "", from: "", to: "" });
    } catch (err) {
      console.log(err);
      alert("Error submitting booking");
    }
  };

  // Render login
  if (!role) {
    return (
      <div className="App">
        <h1>Cab Booking App</h1>
        <input
          placeholder="Username"
          value={loginData.username}
          onChange={(e) =>
            setLoginData({ ...loginData, username: e.target.value })
          }
        />
        <input
          type="password"
          placeholder="Password"
          value={loginData.password}
          onChange={(e) =>
            setLoginData({ ...loginData, password: e.target.value })
          }
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  // Render user booking form
  if (role === "user") {
    return (
      <div className="App">
        <h1>Booking Form</h1>
        <form onSubmit={handleFormSubmit}>
          <input
            placeholder="Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />
          <input
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
            required
          />
          <input
            type="time"
            value={formData.time}
            onChange={(e) =>
              setFormData({ ...formData, time: e.target.value })
            }
            required
          />
          <select
            value={formData.from}
            onChange={(e) =>
              setFormData({ ...formData, from: e.target.value })
            }
            required
          >
            <option value="">From</option>
            {locations.map((loc, i) => (
              <option key={i} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <select
            value={formData.to}
            onChange={(e) => setFormData({ ...formData, to: e.target.value })}
            required
          >
            <option value="">To</option>
            {locations.map((loc, i) => (
              <option key={i} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <button type="submit">Submit Booking</button>
        </form>
      </div>
    );
  }

  // Render admin booking list
  if (role === "admin") {
    return (
      <div className="App">
        <h1>All Bookings</h1>
        <div className="booking-list">
          {bookings.length === 0 ? (
            <p>No bookings yet</p>
          ) : (
            bookings.map((b) => (
              <div key={b._id} className="booking-card">
                <h3>{b.name}</h3>
                <p>Date: {b.date}</p>
                <p>Time: {b.time}</p>
                <p>
                  From: {b.from} → To: {b.to}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }
}

export default App;
