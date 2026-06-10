import React, { useState } from 'react';
import './BookingForm.css';
import { Send } from 'lucide-react';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    eventType: '',
    budget: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const whatsappNumber = '917903817049';
    const text = `Hi, I want to book Rajat Dubey.%0A%0A*Name:* ${formData.name}%0A*Location:* ${formData.location}%0A*Event Type:* ${formData.eventType}%0A*Budget:* ${formData.budget}%0A*Message:* ${formData.message}`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="booking-form-container glass-card fade-in hover-float">
      <div className="booking-header">
        <h2>Express Booking</h2>
        <p>Fill out the details below to check availability and get a quote.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="e.g. Rahul Sharma" 
            required 
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Event Location</label>
          <input 
            type="text" 
            id="location" 
            name="location" 
            placeholder="e.g. New Delhi, NCR" 
            required 
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="eventType">Event Type</label>
          <select id="eventType" name="eventType" required onChange={handleChange} defaultValue="">
            <option value="" disabled>Select Event Type</option>
            <option value="Live Concert">Live Concert</option>
            <option value="Wedding / Sangeet">Wedding / Sangeet</option>
            <option value="Corporate Event">Corporate Event</option>
            <option value="Private Party">Private Party</option>
            <option value="College Fest">College Fest</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="budget">Approximate Budget (INR)</label>
          <input 
            type="text" 
            id="budget" 
            name="budget" 
            placeholder="e.g. 50,000 - 1,00,000" 
            required 
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Additional Details</label>
          <textarea 
            id="message" 
            name="message" 
            rows="3" 
            placeholder="Tell us more about the event date, venue, etc."
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="submit-btn glow-red">
          <span>Send Booking Request</span>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
