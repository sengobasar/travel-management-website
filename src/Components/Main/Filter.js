import React, { useState } from "react";
import Filter from "./Filter"; // Import the Filter component
import "./Main.scss";
import { motion } from "framer-motion";
import { FaInfoCircle } from "react-icons/fa";
import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";
import img4 from "../../assets/img4.jpg";

const allDestinations = [
  { id: 1, name: "Maldives", location: "Indian Ocean", image: img1, price: 2500, availableDates: ["2025-06-01"] },
  { id: 2, name: "Switzerland", location: "Europe", image: img2, price: 2000, availableDates: ["2025-06-10"] },
  { id: 3, name: "Bali", location: "Indonesia", image: img3, price: 1200, availableDates: ["2025-07-15"] },
  { id: 4, name: "Paris", location: "France", image: img4, price: 1800, availableDates: ["2025-08-20"] },
];

const Main = () => {
  const [filteredDestinations, setFilteredDestinations] = useState(allDestinations);

  const handleFilter = ({ search, maxPrice, date }) => {
    let filtered = allDestinations.filter(dest => {
      return (
        (search ? dest.name.toLowerCase().includes(search.toLowerCase()) : true) &&
        (maxPrice ? dest.price <= parseInt(maxPrice) : true) &&
        (date ? dest.availableDates.includes(date) : true)
      );
    });

    setFilteredDestinations(filtered);
  };

  return (
    <section className="main container section">
      <div className="secTitle">
        <h1>Most Visited Destinations</h1>
      </div>

      {/* Add the Filter Component */}
      <Filter onFilter={handleFilter} />

      <div className="setContent grid">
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
              </div>
            </motion.div>
          ))
        ) : (
          <p>No destinations found</p>
        )}
      </div>
    </section>
  );
};

export default Main;


