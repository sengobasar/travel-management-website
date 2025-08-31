const mongoose = require("mongoose");

const DestinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
  availableDates: [{ type: Date }],
});

module.exports = mongoose.model("Destination", DestinationSchema);
