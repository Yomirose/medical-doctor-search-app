const User = require("../models/User");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");

async function register(req, res) {
  try {
    const { name, email, password, role } = req.body;

    // Validate role
    if (!["doctor", "patient"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    if (role === "doctor") {
      if (
        !req.body.image ||
        !req.body.telephone ||
        !req.body.address ||
        !req.body.openingHours ||
        !req.body.medicalSpecialty ||
        !req.body.location
      ) {
        return res.status(400).json({ message: "Missing doctor fields" });
      }
    }

    //  Check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Create User
    const newUser = new User({
      name,
      email,
      password,
      role,
    });

    const savedUser = await newUser.save();

    //  Create Doctor
    if (role === "doctor") {
      const doctor = new Doctor({
        user: savedUser._id,
        image: req.body.image,
        telephone: req.body.telephone,
        address: req.body.address,
        openingHours: req.body.openingHours,
        medicalSpecialty: req.body.medicalSpecialty,
        description: req.body.description,
        sameAs: req.body.sameAs ? [req.body.sameAs] : [],
        location: req.body.location,
      });

      await doctor.save();
    }

    // Create Patient
    if (role === "patient") {
      const patient = new Patient({
        user: savedUser._id,
        profilePic: req.body.profilePic,
        phone: req.body.phone,
        address: req.body.address,
      });

      await patient.save();
    }

    // Response
    res.status(201).json({
      message: "User registered successfully",
      user: savedUser,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = register;