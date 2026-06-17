const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  profilePic: {
    type: String
  },

  phone: {
    type: String
  },

  address: {
    type: String
  },
  sameAs: [{
    type: String
  }],

}, { timestamps: true });

module.exports = mongoose.model("Patient", PatientSchema);