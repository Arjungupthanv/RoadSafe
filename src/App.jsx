import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DangerMap from './pages/DangerMap';
import Weather from './pages/Weather';
import SafetyCheck from './pages/SafetyCheck';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<DangerMap />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/safety-check" element={<SafetyCheck />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
