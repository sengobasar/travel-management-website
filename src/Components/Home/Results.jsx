import React from "react";
import { useLocation, Link } from "react-router-dom";
import { bookPackage } from "../../api/bookings"; // Adjust path if needed
import "./Results.scss";

const Results = () => {
  const location = useLocation();
  const packages = location.state?.packages || [];

  const handleBooking = async (pkg) => {
    const bookingData = {
      userId: "guest", // Replace with real user ID if needed
      package: pkg,
      bookedAt: new Date().toISOString(),
    };

    try {
      const response = await bookPackage(bookingData);
      console.log("Booking successful:", response.data);
      alert(`Booked ${pkg.location} successfully!`);
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Failed to book. Please try again.");
    }
  };

  return (
    <section className="results">
      <h1>Filtered Travel Packages</h1>

      {packages.length > 0 ? (
        <div className="packages-container">
          {packages.map((pkg) => (
            <div key={pkg._id} className="packageCard">
              <img 
                src={
                  pkg.image.startsWith('/') 
                    ? `${process.env.PUBLIC_URL}${pkg.image}` 
                    : pkg.image
                } 
                alt={pkg.location} 
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = 'https://via.placeholder.com/300x200?text=Travel+Package';
                }}
                style={{ 
                  width: '100%', 
                  height: '250px', 
                  objectFit: 'cover' 
                }}
              />
              <h3>{pkg.location}</h3>
              <p>{pkg.description}</p>
              <span className="price">${pkg.price}</span>
              <button onClick={() => handleBooking(pkg)} className="book-btn">
                Book Now
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-results">No packages found. Try a different filter.</p>
      )}

      <Link to="/" className="btn back-btn">🔙 Back to Home</Link>
    </section>
  );
};

export default Results;
