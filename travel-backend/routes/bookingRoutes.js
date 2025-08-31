const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// POST /api/bookings
router.post("/", async (req, res) => {
  const { userId, package } = req.body;

  try {
    const newBooking = new Booking({ userId, package }); // bookedAt handled by schema
    await newBooking.save();
    res.status(201).json({
      message: "Booking saved successfully",
      booking: newBooking,
    });
  } catch (error) {
    console.error("Booking error:", error); // helpful for debugging
    res.status(500).json({ error: "Failed to save booking" });
  }
});

module.exports = router;
