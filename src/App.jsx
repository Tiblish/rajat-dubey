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

      {/* Unified Mobile Sticky Bar */}
      <div className="mobile-sticky-bar">
        <a href="https://wa.me/917903817049" target="_blank" rel="noopener noreferrer" className="mobile-cta-btn btn-whatsapp-slim">
          <FaWhatsapp size={20}/> WHATSAPP
        </a>
        <Link to="/contact" className="mobile-cta-btn btn-book-slim">
          BOOK NOW
        </Link>
      </div>
    </Router>
  );
}

export default App;
