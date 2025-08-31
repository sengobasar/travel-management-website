const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  package: {
    type: Object, // You could replace this with a sub-schema later
    required: true,
  },
  bookedAt: {
    type: Date,
    default: Date.now, // Automatically sets booking time
  },
});

module.exports = mongoose.model("Booking", bookingSchema);
