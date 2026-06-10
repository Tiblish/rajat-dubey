import React from 'react';
import MediaCard from '../components/MediaCard';
import './Media.css';

const Media = () => {
  const popularSongs = [
    { id: 1, url: 'https://youtu.be/jd-Z-Mom-kc?si=mjwiWjnwHOm-EN5z', platform: 'youtube', title: 'Live Performance in Delhi' },
    { id: 2, url: 'https://youtube.com/shorts/SYW3nMW0x7M?si=GbB9wJhQR0j22zbL', platform: 'youtube', title: 'Haryanvi Mashup' },
    { id: 3, url: 'https://youtube.com/shorts/wJ8W_oK_-yY?si=Q1bIvi0SnKzcirb7', platform: 'youtube', title: 'Soulful Hindi Cover' },
    { id: 4, url: 'https://youtube.com/shorts/hXxmDOIyxz8?si=Wkoc7Ni15-J1OAU6', platform: 'youtube', title: 'Acoustic Session' },
  ];

  const instagramReels = [
    { id: 5, url: 'https://www.instagram.com/reel/DXMBsHnDtPZ/?igsh=MTB3NHkwOWw5M3BvZA==', platform: 'instagram' },
    { id: 6, url: 'https://www.instagram.com/reel/DUTeBDwk9Gi/?igsh=aTcwcmY3YWVianNz', platform: 'instagram' }
  ];

  return (
    <div className="media-page container pt-4 pb-4 fade-in">
      
      {/* Setlist / Popular Songs Slider */}
      <div className="text-center mb-4" id="setlist">
        <h1 className="section-title">Popular Songs / Setlist</h1>
        <div className="title-underline"></div>
        <p className="text-grey">Scroll to explore Rajat's top tracks and covers on YouTube.</p>
      </div>

      <div className="horizontal-slider-container mb-4">
        <div className="horizontal-slider">
          {popularSongs.map(video => (
            <div className="slider-item" key={video.id}>
              <div className="glow-wrapper hover-float">
                <MediaCard url={video.url} platform={video.platform} />
              </div>
              <h4 className="track-title mt-4">{video.title}</h4>
            </div>
          ))}
        </div>
      </div>

      <div className="section-divider"></div>

      {/* Instagram Reels Grid */}
      <div className="text-center mb-4 mt-4 pt-4">
        <h2 className="section-title">Instagram Reels</h2>
        <div className="title-underline"></div>
        <p className="text-grey">Behind the scenes and quick bites.</p>
      </div>

      <div className="media-grid">
        {instagramReels.map(video => (
          <div className="glow-wrapper hover-float" key={video.id}>
            <MediaCard url={video.url} platform={video.platform} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Media;
