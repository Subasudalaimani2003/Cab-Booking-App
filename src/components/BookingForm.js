import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaMapMarkerAlt, FaClock, FaCalendarAlt } from "react-icons/fa";

const BookingForm = ({ adminView=false }) => {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    from: "",
    to: "",
  });

  const [bookings, setBookings] = useState([]);
  const locations = ["Tirunelveli", "Madurai", "Chennai", "Coimbatore", "Bangalore"];

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/bookings", formData);
      alert("Booking created successfully!");
      setFormData({ name: "", date: "", time: "", from: "", to: "" });
    } catch (err) {
      alert("Error booking cab");
    }
  };

  const fetchBookings = async () => {
    const res = await axios.get("http://localhost:5000/api/bookings");
    setBookings(res.data);
  };

  useEffect(() => { if(adminView) fetchBookings(); }, [adminView]);

  return (
    <div>
      {!adminView && (
        <form onSubmit={handleSubmit}>
          <h2>Book a Cab</h2>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
          <select name="from" value={formData.from} onChange={handleChange} required>
            <option value="">From</option>
            {locations.map((loc,i)=><option key={i} value={loc}>{loc}</option>)}
          </select>
          <select name="to" value={formData.to} onChange={handleChange} required>
            <option value="">To</option>
            {locations.map((loc,i)=><option key={i} value={loc}>{loc}</option>)}
          </select>
          <button type="submit">Book Cab</button>
        </form>
      )}

      {adminView && (
        <div className="booking-cards">
          {bookings.map(b => (
            <div key={b._id} className="booking-card">
              <h3>{b.name}</h3>
              <p><FaCalendarAlt /> {b.date}</p>
              <p><FaClock /> {b.time}</p>
              <p><FaMapMarkerAlt /> {b.from} → {b.to}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingForm;
