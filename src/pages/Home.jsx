import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content fade-in">
                        <div className="hero-badge">🛡️ Road Safety Initiative</div>
                        <h1 className="hero-title">
                            Drive Safe. <span className="gradient-text">Arrive Alive.</span>
                        </h1>
                        <p className="hero-subtitle">
                            Your comprehensive road safety companion - helping prevent accidents through
                            awareness, real-time alerts, and driver readiness assessment.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/map" className="btn btn-primary btn-lg">
                                View Danger Zones
                            </Link>
                            <Link to="/safety-check" className="btn btn-outline btn-lg">
                                Take Safety Check
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <h2 className="section-title">How RoadSafe Helps You</h2>
                    <div className="features-grid">
                        <div className="feature-card fade-in">
                            <div className="feature-icon">🗺️</div>
                            <h3>Interactive Danger Map</h3>
                            <p>
                                Explore accident-prone zones, school areas, and hazardous road sections.
                                Get real-time safety warnings for your route.
                            </p>
                            <Link to="/map" className="feature-link">
                                Explore Map →
                            </Link>
                        </div>

                        <div className="feature-card fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="feature-icon">🌦️</div>
                            <h3>Weather Safety Alerts</h3>
                            <p>
                                Receive dynamic driving tips based on current weather conditions.
                                Stay prepared for rain, fog, heat, and more.
                            </p>
                            <Link to="/weather" className="feature-link">
                                Check Weather →
                            </Link>
                        </div>

                        <div className="feature-card fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="feature-icon">✅</div>
                            <h3>Driver Readiness Test</h3>
                            <p>
                                Complete a pre-drive safety checklist and test your reaction time.
                                Ensure you're fit to drive before hitting the road.
                            </p>
                            <Link to="/safety-check" className="feature-link">
                                Start Check →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">1.3M+</div>
                            <div className="stat-label">Annual Road Deaths Worldwide</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">90%</div>
                            <div className="stat-label">Preventable with Awareness</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Real-Time Safety Monitoring</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Drive Safer?</h2>
                        <p>Join thousands of drivers making our roads safer every day.</p>
                        <Link to="/safety-check" className="btn btn-primary btn-lg">
                            Get Started Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
