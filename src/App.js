import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-story" element={<div>Our Story Page</div>} />
            <Route path="/village-info" element={<div>Village Info Page</div>} />
            <Route path="/phone-numbers" element={<div>Phone Numbers Page</div>} />
            <Route path="/awards" element={<div>Awards Page</div>} />
            <Route path="/innovative" element={<div>Innovative Page</div>} />
            <Route path="/gallery" element={<div>Gallery Page</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

