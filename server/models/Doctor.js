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

  description: String,

  hospitalName: {
    type: String,
    required: true
  },

  licenseNumber: {
    type: String,
    required: true,
    unique: true
  },

  yearsOfExperience: Number,

  governmentId: {
    type: String
  },

  medicalCertificate: {
    type: String
  },

  selfieImage: {
    type: String
  },

  isVerified: {
    type: Boolean,
    default: false
  },

  verificationStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },

  // GEOJSON
  location: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point"
    },

    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  
  sameAs: [{
    type: String
  }],

}, { timestamps: true });

DoctorSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Doctor", DoctorSchema);