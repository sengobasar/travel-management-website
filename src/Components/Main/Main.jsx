import React, { useState, useEffect, useContext } from "react";
import "./Main.scss";
import { FilterContext } from "../context/FilterContext";
import { motion } from "framer-motion";
import { FaInfoCircle } from "react-icons/fa";
import { bookPackage } from "../../api/bookings"; // Correct import
import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";

const allDestinations = [
  { id: 1, name: "Maldives", location: "Indian Ocean", image: img1, price: 2500, availableDates: ["2025-06-01"] },
  { id: 2, name: "Switzerland", location: "Europe", image: img2, price: 2000, availableDates: ["2025-06-10"] },
  { id: 3, name: "Bali", location: "Indonesia", image: img3, price: 1200, availableDates: ["2025-07-15"] },
];

const Main = () => {
  const { filters } = useContext(FilterContext);
  const [filteredDestinations, setFilteredDestinations] = useState(allDestinations);
  const [bookingStatus, setBookingStatus] = useState("");

  useEffect(() => {
    handleFilter(filters);
  }, [filters]);

  const handleFilter = ({ search, maxPrice, date }) => {
    let filtered = allDestinations.filter((dest) => (
      (search ? dest.name.toLowerCase().includes(search.toLowerCase()) : true) &&
      (maxPrice ? dest.price <= parseInt(maxPrice) : true) &&
      (date ? dest.availableDates.includes(date) : true)
    ));
    setFilteredDestinations(filtered);
  };

  const handleBookNow = async (dest) => {
    try {
      setBookingStatus("Booking in progress...");
      const bookingData = {
        userId: localStorage.getItem("userId") || "guest",
        package: dest,
        bookedAt: new Date().toISOString(),
      };
      const response = await bookPackage(bookingData);
      setBookingStatus("Booking successful! " + response.message);
      setTimeout(() => setBookingStatus(""), 3000);
    } catch (error) {
      setBookingStatus("Failed to book: " + (error || "Unknown error"));
      setTimeout(() => setBookingStatus(""), 3000);
    }
  };

  return (
    <section className="main container section">
      <div className="secTitle">
        <h1>Most Visited Destinations</h1>
      </div>
      <div className="setContent">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map((dest) => (
            <motion.div
              key={dest.id}
              className="destinationCard"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ duration: 0.3 }}
            >
              <img src={dest.image} alt={dest.name} className="destinationImage" />
              <div className="destinationInfo">
                <h3>{dest.name}</h3>
                <p>{dest.location}</p>
                <p className="price">${dest.price}</p>
                <button className="detailBtn">
                  More Details <FaInfoCircle className="infoIcon" />
                </button>
                <button
                  className="bookNowBtn"
                  onClick={() => handleBookNow(dest)}
                >
                  📅 Book Now
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <p>No destinations found</p>
        )}
      </div>
      {bookingStatus && <p className="booking-status">{bookingStatus}</p>}
    </section>
  );
};

export default Main;