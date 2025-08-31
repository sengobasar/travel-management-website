import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.scss";
import video from "../../assets/video.mp4";
import { GrLocation } from "react-icons/gr";
import { HiFilter } from "react-icons/hi";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";

const Home = () => {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState(0);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handlePriceChange = (event) => setPrice(event.target.value);

  const handleFilter = async () => {
    try {
      setError("");
      if (!location || !date || !price) {
        setError("Please enter location, date, and price before filtering!");
        return;
      }
      const month = new Date(date).toLocaleString("en-US", { month: "long" });
      console.log("Frontend Filter Params:", { 
        location, 
        month, 
        price, 
        dateProvided: date 
      });

      const response = await axios.get("http://localhost:5000/api/packages", {
        params: { location, month, price },
        // Add timeout to catch potential network issues
        timeout: 10000
      });
      
      console.log("Full Backend Response:", response);
      console.log("Backend Response Data:", response.data);

      // Check response structure
      if (!response.data || !response.data.data) {
        setError("Unexpected response format from server.");
        return;
      }

      const packages = response.data.data;

      if (packages.length === 0) {
        setError("No packages found. Try a different filter.");
      } else {
        navigate("/results", { state: { packages } });
      }
    } catch (err) {
      // More detailed error logging
      if (err.response) {
        console.error('Error Response Details:', {
          data: err.response.data,
          status: err.response.status,
          headers: err.response.headers
        });
        
        // More informative error message
        const errorMsg = err.response.data.message || 
          err.response.data || 
          "Failed to fetch packages.";
        
        setError(errorMsg);
      } else if (err.request) {
        console.error('No Response Received:', err.request);
        setError("No response from server. Check your connection.");
      } else {
        console.error('Request Setup Error:', err.message);
        setError("Error setting up the request. Please try again.");
      }

      // Log the full error for debugging
      console.error('Complete Error Object:', err);
    }
  };

  return (
    <section className="home">
      <div className="overlay">
        <video muted autoPlay loop>
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="homeContent container">
          <div className="textDiv">
            <span className="smallText">Our Packages</span>
            <h1 className="homeTitle">Search Your Holidays</h1>
          </div>
          <div className="cardDiv">
            <div className="inputBox">
              <div className="input flex">
                <GrLocation className="icon" />
                <input
                  type="text"
                  placeholder="Enter location..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>
            <div className="inputBox">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="inputBox">
              <div className="input flex rangeInput">
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="10"
                  value={price}
                  onChange={handlePriceChange}
                />
                <span className="priceValue">${price}</span>
              </div>
            </div>
          </div>
          <div className="filterButton">
            <button className="btn flex" onClick={handleFilter}>
              <HiFilter className="icon" /> Filter
            </button>
          </div>
          {error && <p className="error-message">{error}</p>}
          <div className="socialIcons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="socialIcon" />
            </a>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp className="socialIcon" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;