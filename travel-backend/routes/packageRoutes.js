const express = require("express");
const router = express.Router();
const Package = require("../models/Package"); // Import your package model

// GET /api/packages?location=Paris&month=June&price=1200
router.get("/", async (req, res) => {
  try {
    let { location, month, price } = req.query;

    console.log("Received Query Params:", { location, month, price });

    // Validate and sanitize input
    let filter = {};

    if (location) {
      // More flexible location matching
      filter.location = new RegExp(location, "i");
    }

    if (month) {
      // Handle partial month matching and variations
      const monthRegex = new RegExp(month, 'i');
      filter.month = monthRegex;
    }

    if (price) {
      // Ensure price is a valid number and apply the filter
      price = parseInt(price);
      if (isNaN(price)) {
        return res.status(400).json({ message: "Invalid price value." });
      }
      filter.price = { $lte: price }; // Price filter: Less than or equal to the provided price
    }

    console.log("Constructed MongoDB Filter:", JSON.stringify(filter, null, 2));

    // Fetch ALL packages for debugging
    const allPackages = await Package.find({});
    console.log("All Available Packages:", allPackages);

    // Fetch the packages from MongoDB with the given filter
    const packages = await Package.find(filter);

    console.log("Matching Packages:", packages);

    if (packages.length === 0) {
      console.log("No packages found with filter:", filter);
      return res.status(404).json({ 
        message: "No packages found. Try a different filter.",
        allPackages: allPackages,
        appliedFilter: filter
      });
    }

    // Structured response with metadata
    res.status(200).json({
      status: "success",
      message: "Packages found successfully.",
      data: packages
    });
  } catch (error) {
    console.error("Error Fetching Packages:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;
