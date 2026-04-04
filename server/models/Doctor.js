const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  image: {
    type: String,
    required: true
  },

  telephone: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  openingHours: {
    type: String,
    required: true
  },

  medicalSpecialty: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  sameAs: [{
    type: String
  }],

  // 📍 Location for searching doctors nearby
  location: {
    type: String,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Doctor", DoctorSchema);