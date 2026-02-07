import React from 'react';
import './About.css';

function About() {
    return (
        <div className="about-page page">
            <div className="container">
                <div className="page-header">
                    <h1>ℹ️ About RoadSafe</h1>
                    <p>Our mission to make roads safer for everyone</p>
                </div>

                {/* Mission Section */}
                <div className="mission-card card">
                    <h2>🎯 Our Mission</h2>
                    <p>
                        RoadSafe is dedicated to reducing road accidents and saving lives through
                        technology-driven awareness and prevention. We believe that most accidents
                        are preventable with the right information, preparation, and mindfulness.
                    </p>
                    <p>
                        By providing real-time hazard information, weather-based safety alerts, and
                        driver readiness assessments, we empower drivers to make safer decisions
                        every time they get behind the wheel.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="features-overview">
                    <h2>🚀 Key Features</h2>
                    <div className="features-grid">
                        <div className="feature-box">
                            <div className="feature-icon">🗺️</div>
                            <h3>Interactive Danger Map</h3>
                            <p>
                                Visualize accident-prone zones, school areas, sharp turns, and low-visibility
                                sections. Get safety warnings specific to each location.
                            </p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon">🌦️</div>
                            <h3>Weather Safety Alerts</h3>
                            <p>
                                Receive dynamic driving tips based on current weather conditions including
                                rain, fog, heat, and more. Stay prepared for changing conditions.
                            </p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon">✅</div>
                            <h3>Pre-Drive Checklist</h3>
                            <p>
                                Complete a comprehensive safety checklist before every trip to ensure
                                you and your vehicle are ready for the road.
                            </p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon">⚡</div>
                            <h3>Reaction Time Test</h3>
                            <p>
                                Test your alertness and reaction speed to determine if you're fit to drive.
                                Get personalized feedback based on your performance.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Impact Section */}
                <div className="impact-section">
                    <h2>📊 The Impact We're Making</h2>
                    <div className="impact-grid">
                        <div className="impact-stat">
                            <div className="stat-icon">🚗</div>
                            <div className="stat-number">1.3M+</div>
                            <div className="stat-text">Annual road deaths worldwide</div>
                        </div>
                        <div className="impact-stat">
                            <div className="stat-icon">⚠️</div>
                            <div className="stat-number">90%</div>
                            <div className="stat-text">Of accidents are preventable</div>
                        </div>
                        <div className="impact-stat">
                            <div className="stat-icon">💡</div>
                            <div className="stat-number">24/7</div>
                            <div className="stat-text">Real-time safety monitoring</div>
                        </div>
                    </div>
                </div>

                {/* Future Roadmap */}
                <div className="roadmap-card card">
                    <h2>🔮 Future Enhancements</h2>
                    <p>
                        RoadSafe is built with a future-ready architecture. Here's what's coming next:
                    </p>
                    <ul className="roadmap-list">
                        <li>
                            <strong>Real Accident Data Integration:</strong> Connect with traffic authorities
                            to display actual accident data and real-time road closures.
                        </li>
                        <li>
                            <strong>User-Reported Hazards:</strong> Allow drivers to report new hazards,
                            potholes, and dangerous conditions in real-time.
                        </li>
                        <li>
                            <strong>Route Planning:</strong> Suggest safer routes based on danger zones,
                            weather conditions, and time of day.
                        </li>
                        <li>
                            <strong>Mobile App:</strong> Native iOS and Android apps for on-the-go
                            safety monitoring and alerts.
                        </li>
                        <li>
                            <strong>Community Features:</strong> Connect with other safe drivers,
                            share tips, and build a community focused on road safety.
                        </li>
                        <li>
                            <strong>AI-Powered Predictions:</strong> Use machine learning to predict
                            accident-prone times and conditions.
                        </li>
                    </ul>
                </div>

                {/* Technology Stack */}
                <div className="tech-stack-card card">
                    <h2>⚙️ Technology Stack</h2>
                    <div className="tech-grid">
                        <div className="tech-item">
                            <strong>Frontend:</strong> React 18 with Vite
                        </div>
                        <div className="tech-item">
                            <strong>Mapping:</strong> Leaflet (OpenStreetMap)
                        </div>
                        <div className="tech-item">
                            <strong>Weather API:</strong> OpenWeather
                        </div>
                        <div className="tech-item">
                            <strong>Routing:</strong> React Router
                        </div>
                        <div className="tech-item">
                            <strong>Styling:</strong> Modern CSS with custom design system
                        </div>
                        <div className="tech-item">
                            <strong>HTTP Client:</strong> Axios
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="cta-section">
                    <div className="cta-content">
                        <h2>Drive Safe. Arrive Alive.</h2>
                        <p>
                            Every journey matters. Every life matters. Together, we can make our roads safer.
                        </p>
                        <div className="cta-motto">
                            <div className="motto-icon">🛡️</div>
                            <div className="motto-text">
                                "Safety is not a gadget but a state of mind." - Eleanor Everet
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
