import React from 'react';
import BookingForm from '../components/BookingForm';

const Contact = () => {
  return (
    <div className="contact-page container pt-4 pb-4 fade-in">
      <div className="text-center mb-4">
        <h1 className="section-title">Book The Artist</h1>
        <div className="title-underline"></div>
        <p className="text-grey mb-4">
          For business inquiries, live concerts, and event bookings, please fill out the express form below.
        </p>
      </div>
      
      <BookingForm />

      <div className="text-center mt-4 pt-4">
        <p className="text-grey mb-2">Or reach out directly:</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <a href="tel:7903817049" className="btn-secondary outline">
            Call: +91 7903817049
          </a>
          <a href="https://wa.me/917903817049" target="_blank" rel="noopener noreferrer" className="btn-secondary outline" style={{ borderColor: '#25D366', color: '#25D366' }}>
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
