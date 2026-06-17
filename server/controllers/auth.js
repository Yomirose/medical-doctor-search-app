const User = require("../models/User");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const validator = require("validator");


async function register(req, res) {
  try {
    const { name, email, password, role } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate role
    if (!["doctor", "patient"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role"
      });
    }

    if (role === "doctor") {
      if (
        !req.body.image ||
        !req.body.telephone ||
        !req.body.address ||
        !req.body.openingHours ||
        !req.body.medicalSpecialty ||
        !req.body.hospitalName ||
        !req.body.licenseNumber ||
        !req.body.location ||
        !req.body.location.coordinates ||
        req.body.location.coordinates.length !== 2 
      ) {
        return res.status(400).json({ message: "Missing doctor fields" });
      }
    }

    //  PASSWORD STRENGTH CHECK 

    if (!validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1
    })) {
      return res.status(400).json({
        message: "Password must be strong (8+ chars, upper, lower, number, symbol)"
      });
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

        hospitalName: req.body.hospitalName,
        licenseNumber: req.body.licenseNumber,
        yearsOfExperience: req.body.yearsOfExperience,

        governmentId: req.body.governmentId,
        medicalCertificate: req.body.medicalCertificate,
        selfieImage: req.body.selfieImage,

        sameAs: req.body.sameAs ? [req.body.sameAs] : [],

        location: {
          type: req.body.location.type,
          coordinates: req.body.location.coordinates
        },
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
      message: "You have Successfully Registered",
      user: userWithoutPassword,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check password 
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ACCESS TOKEN (short life)
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "15m" }
    );

    // REFRESH TOKEN (long life)
    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    // ACCESS TOKEN COOKIE
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000
    });

    // REFRESH TOKEN COOKIE
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  register,
  loginUser
};