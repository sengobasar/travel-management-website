const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema({
  location: { type: String, required: true },
  month: { type: String, required: true }, // Store month as "June", "July", etc.
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String } // URL of the package image
});

module.exports = mongoose.model("Package", PackageSchema);
