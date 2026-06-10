import React from 'react';
import './MediaCard.css';

const MediaCard = ({ url, platform }) => {
  let embedUrl = '';

  if (platform === 'youtube') {
    // Extract video ID from shorts or regular URL
    // e.g. https://youtu.be/jd-Z-Mom-kc?si=...
    // e.g. https://youtube.com/shorts/SYW3nMW0x7M?si=...
    let videoId = '';
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('/shorts/')) {
      videoId = url.split('/shorts/')[1].split('?')[0];
    }
    embedUrl = `https://www.youtube.com/embed/${videoId}`;
  } else if (platform === 'instagram') {
    // e.g. https://www.instagram.com/reel/DXMBsHnDtPZ/?igsh=...
    const reelId = url.split('/reel/')[1]?.split('/')[0];
    embedUrl = `https://www.instagram.com/p/${reelId}/embed`;
  }

  return (
    <div className="media-card fade-in">
      {platform === 'youtube' ? (
        <iframe
          width="100%"
          height="100%"
          src={embedUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="media-iframe"
        ></iframe>
      ) : (
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          allowTransparency="true"
          className="media-iframe instagram-embed"
        ></iframe>
      )}
    </div>
  );
};

export default MediaCard;
