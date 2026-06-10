import React from 'react';
import Marquee from '../components/Marquee';
import MediaCard from '../components/MediaCard';
import { Link } from 'react-router-dom';
import { Play, CheckCircle, Zap, DollarSign, Users, Mic, MapPin, Calendar } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page fade-in">
      <Marquee />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content-wrapper">
          <div className="hero-side-video desktop-only">
            <MediaCard url="https://youtube.com/shorts/SYW3nMW0x7M?si=GbB9wJhQR0j22zbL" platform="youtube" />
          </div>

          <div className="hero-content">
            <h1>Rajat Dubey</h1>
            <p className="hero-subtitle">The Voice of Hindi & Haryanvi</p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary glow-red">Book Now</Link>
              <Link to="/media" className="btn-secondary hover-float">
                <Play size={18} /> Watch Videos
              </Link>
            </div>
          </div>

          <div className="hero-side-video desktop-only right-side">
            <MediaCard url="https://youtube.com/shorts/wJ8W_oK_-yY?si=Q1bIvi0SnKzcirb7" platform="youtube" />
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="quick-info-bar">
        <div className="container quick-info-container">
          <div className="info-item"><Mic size={16}/> Live Performer</div>
          <span className="info-dot">•</span>
          <div className="info-item"><MapPin size={16}/> Pan India</div>
          <span className="info-dot">•</span>
          <div className="info-item"><Calendar size={16}/> 5+ Yrs Exp</div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Social Proof / Stats */}
      <section className="stats-section container pt-4 pb-4">
        <div className="stats-grid">
          <div className="stat-card glass-card hover-float">
            <h3>150+</h3>
            <p>Live Performances</p>
          </div>
          <div className="stat-card glass-card hover-float">
            <h3>50K+</h3>
            <p>Audience Entertained</p>
          </div>
          <div className="stat-card glass-card hover-float">
            <h3>100%</h3>
            <p>Client Satisfaction</p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Featured Video */}
      <section className="featured-video-section container pt-4 pb-4">
        <h2 className="section-title text-center">Featured Performance</h2>
        <div className="title-underline"></div>
        <div className="featured-video-wrapper hover-float">
          <MediaCard url="https://youtu.be/jd-Z-Mom-kc?si=mjwiWjnwHOm-EN5z" platform="youtube" />
        </div>
        <div className="text-center mt-4">
          <Link to="/media" className="btn-secondary outline hover-float">View All Media</Link>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Why Book With Us */}
      <section className="why-book-section container pt-4 pb-4">
        <h2 className="section-title text-center">Why Book Rajat?</h2>
        <div className="title-underline"></div>
        <div className="why-grid">
          <div className="why-card">
            <CheckCircle size={40} className="why-icon" />
            <h4>Verified Artist</h4>
            <p>Direct booking without hidden middlemen.</p>
          </div>
          <div className="why-card">
            <Zap size={40} className="why-icon" />
            <h4>High Energy</h4>
            <p>Guaranteed to keep the crowd on their feet.</p>
          </div>
          <div className="why-card">
            <DollarSign size={40} className="why-icon" />
            <h4>Best Price</h4>
            <p>Transparent pricing tailored to your event.</p>
          </div>
        </div>
      </section>
      
      <div className="section-divider"></div>

    </div>
  );
};

export default Home;
