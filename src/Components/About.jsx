import React from 'react';
import './About.scss';

const About = () => {
  return (
    <section className="about">
      <div className="about-content">
        <h2>About Us</h2>
        <div className="about-grid">
          <div className="about-text">
            <h3>Welcome to Your Perfect Travel Companion</h3>
            <p>At TravelEase, we are passionate about helping you explore the world. Our mission is to make travel planning simple, enjoyable, and stress-free. With our carefully curated destinations and personalized services, we aim to create unforgettable experiences for every traveler.</p>
            
            <h4>Why Choose Us?</h4>
            <ul>
              <li>Expertly curated destinations</li>
              <li>Competitive pricing</li>
              <li>24/7 customer support</li>
              <li>Flexible booking options</li>
              <li>Safe and secure transactions</li>
            </ul>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <h4>1000+</h4>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <h4>50+</h4>
              <p>Destinations</p>
            </div>
            <div className="stat-item">
              <h4>10+</h4>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
