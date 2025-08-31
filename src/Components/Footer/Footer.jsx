import React from "react";
import "./Footer.scss";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { GiCommercialAirplane } from "react-icons/gi"; // Travel logo icon
import video2 from "../../assets/video2.mp4"; // Background video

const Footer = () => {
  return (
    <footer className="footer">
      {/* Background Video */}
      <video className="footerVideo" src={video2} autoPlay loop muted />

      {/* Content on top of the video */}
      <div className="footerContent">
        <h2 className="footerLogo">
          <GiCommercialAirplane /> TravelGo
        </h2>
        <p>
          Explore the world with us! We provide the best travel packages, 
          guides, and experiences to make your journey unforgettable.
        </p>

        {/* Keep in Touch Section */}
        <h3>Keep in Touch</h3>
        <p>Email: support@travelgo.com</p>
        <p>Phone: +123 456 789</p>

        {/* Social Media Icons */}
        <div className="socialIcons">
          <FaFacebook />
          <FaInstagram />
          <FaTwitter />
        </div>

        {/* Copyright */}
        <p className="copyright">© 2024 TravelGo. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
