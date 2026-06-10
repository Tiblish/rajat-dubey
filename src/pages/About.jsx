import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Star, Music, Play } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page container pt-4 pb-4 fade-in">
      <div className="text-center mb-4">
        <h1 className="section-title">About Rajat Dubey</h1>
        <div className="title-underline"></div>
      </div>

      <div className="about-content glass-card hover-float mb-4">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9af?q=80&w=2070&auto=format&fit=crop" alt="Rajat Dubey" />
        </div>
        <div className="about-text">
          <p>
            <strong>Rajat Dubey</strong> is an extraordinary musical talent whose voice bridges the gap between classic Hindi melodies and high-octane Haryanvi beats. With years of experience performing across the country, Rajat has established himself as a premier entertainer for live concerts, corporate events, and grand weddings.
          </p>
          <p>
            His unique ability to engage the crowd and adapt to the mood of the audience makes him a highly sought-after artist. Whether it's a soulful acoustic session or a full-blown dance party, Rajat's dynamic performances leave a lasting impression.
          </p>
          <p>
            Rajat is officially available for Pan-India bookings. Book him today to make your next event a grand success.
          </p>
        </div>
      </div>

      {/* Action Links Below Bio */}
      <div className="bio-actions">
        <Link to="/media" className="btn-secondary outline hover-float">
          <Play size={18}/> Watch Videos
        </Link>
        <Link to="/contact" className="btn-primary glow-red hover-float">
          Book Now
        </Link>
        <Link to="/media#setlist" className="btn-secondary outline hover-float">
          <Music size={18}/> Popular Songs
        </Link>
      </div>

      <div className="section-divider"></div>

      {/* Reviews Section */}
      <div className="reviews-section pt-4">
        <div className="text-center mb-4">
          <h2 className="section-title">What Fans Say</h2>
          <div className="title-underline"></div>
        </div>

        <div className="reviews-grid">
          <div className="review-card glass-card hover-float">
            <div className="review-header">
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
            </div>
            <p className="review-text">"Absolutely killed it at our wedding! The transition from Hindi romantic to Haryanvi dance tracks was flawless."</p>
            <p className="review-author">- via Instagram DM</p>
          </div>

          <div className="review-card glass-card hover-float">
            <div className="review-header">
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
            </div>
            <p className="review-text">"Attended his virtual meet concert. The energy he brings even through a screen is unmatched! Superb voice."</p>
            <p className="review-author">- via Telegram Fan Group</p>
          </div>

          <div className="review-card glass-card hover-float">
            <div className="review-header">
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
              <Star className="star-icon" fill="currentColor" />
            </div>
            <p className="review-text">"Booked him for a corporate event. Highly professional and knew exactly what the crowd wanted."</p>
            <p className="review-author">- WhatsApp Feedback</p>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default About;
