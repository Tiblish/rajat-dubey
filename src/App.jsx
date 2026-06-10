import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Media from './pages/Media';
import About from './pages/About';
import Contact from './pages/Contact';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/media" element={<Media />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      
      {/* Simple Footer */}
      <footer style={{
        textAlign: 'center', 
        padding: '2rem', 
        marginTop: 'auto',
        color: 'var(--text-grey)',
        fontSize: '0.9rem'
      }}>
        <p>&copy; {new Date().getFullYear()} Rajat Dubey Official. All Rights Reserved.</p>
      </footer>

      {/* Global Floating WhatsApp */}
      <a href="https://wa.me/917903817049" target="_blank" rel="noopener noreferrer" className="floating-whatsapp">
        <FaWhatsapp />
      </a>

      {/* Global Mobile Sticky CTA */}
      <div className="mobile-sticky-cta">
        <Link to="/contact" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
          BOOK NOW
        </Link>
      </div>
    </Router>
  );
}

export default App;
