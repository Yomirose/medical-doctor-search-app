const User = require("../models/User");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const bcrypt = require("bcryptjs");


async function register(req, res) {
  try {
    const { name, email, password, role } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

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
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    //  Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User
    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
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

    // Remove password from response
    const { password: pwd, ...userWithoutPassword } = savedUser._doc;
    
    // Response
    res.status(201).json({
      message: "User registered successfully",
      user: userWithoutPassword,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = register;