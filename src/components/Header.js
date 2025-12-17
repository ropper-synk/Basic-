import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleMap = () => {
    setIsMapOpen(!isMapOpen);
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="container">
            <div className="header-content">
              {/* Header Branding */}
              <div className="header-branding">
                <Link to="/">
                  <img 
                    src="/images/a.png" 
                    alt="Gram-Sansad Karyala Patoda / Gangapur(N.), Aurangabad."
                  />
                </Link>
              </div>

              {/* Header Toggle Holder */}
              <div className="header-toggle-holder">
                <button 
                  className="header-toggle" 
                  type="button"
                  onClick={toggleMenu}
                >
                  <i className={`ico-open ${isMenuOpen ? 'hidden' : ''}`}>☰</i>
                  <i className={`ico-close ${!isMenuOpen ? 'hidden' : ''}`}>✕</i>
                  <span>Menu</span>
                </button>

                <button 
                  className="header-gmap-switcher" 
                  type="button" 
                  title="Show on Map"
                  onClick={toggleMap}
                >
                  <i className={`ico-open ${isMapOpen ? 'hidden' : ''}`}>🗺️</i>
                  <i className={`ico-close ${!isMapOpen ? 'hidden' : ''}`}>✕</i>
                </button>
              </div>

              {/* Header Menu */}
              <div className={`header-menu ${isMenuOpen ? 'open' : ''}`}>
                <nav className="main-menu">
                  <ul className="menu-items">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/our-story">Our Story ( यशोगाथा )</Link></li>
                    <li><Link to="/village-info">Village Info ( गांवाची माहिती )</Link></li>
                    <li><Link to="/phone-numbers">Imp Phone No. ( दूरध्वनी क्रमांक )</Link></li>
                    <li><Link to="/awards">Awards ( गावाला प्राप्त पुरस्कार )</Link></li>
                    <li><Link to="/innovative">Innovative (नाविन्यपूर्ण उपक्रम)</Link></li>
                    <li><Link to="/gallery">Gallery ( संग्रहित छायाचित्रे )</Link></li>
                  </ul>
                </nav>
              </div>

              {/* Header Tools */}
              <div className="header-tools">
                <div className="header-search">
                  <form className="search-form" action="/" method="get">
                    <div className="form-fields">
                      <input 
                        type="text" 
                        name="s" 
                        placeholder="Search this site..." 
                        defaultValue=""
                      />
                      <button className="submit-btn" type="submit">
                        🔍
                      </button>
                    </div>
                  </form>
                </div>

                <button 
                  className="header-gmap-switcher" 
                  type="button" 
                  title="Show on Map"
                  onClick={toggleMap}
                >
                  <i className={`ico-open ${isMapOpen ? 'hidden' : ''}`}>🗺️</i>
                  <i className={`ico-close ${!isMapOpen ? 'hidden' : ''}`}>✕</i>
                  <span>Map</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Header Google Map */}
        {isMapOpen && (
          <div className="header-gmap">
            <div 
              className="gmap-canvas" 
              data-enable-mousewheel="true" 
              data-maptype="hybrid" 
              data-zoom="19" 
              data-latitude="19.809622" 
              data-longitude="75.2505491"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.123456789!2d75.2505491!3d19.809622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDQ4JzM0LjYiTiA3NcKwMTUnMDIuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Patoda Village Location"
              ></iframe>
            </div>
          </div>
        )}
      </header>

      {/* Header Background */}
      <div className="header-bg">
        <div className="header-image"></div>
      </div>
    </>
  );
};

export default Header;

