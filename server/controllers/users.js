const User = require("../models/User");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const mongoose = require("mongoose");


async function getAllUser(req, res) {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users)
    
  } catch (error) {
    res.status(500).json({message: error.message})
  }
}

async function deleteUser(req, res) {
  try {
    // Only admin can delete
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    };
    
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    //  prevent admin deleting themselves (put here)
    if (req.user.id === user._id.toString()) {
      return res.status(400).json({ message: "You cannot delete yourself" });
    }

    //  Delete related profile
    if (user.role == "patient") {
      await Patient.findOneAndDelete({ user: user._id });
    }

    if (user.role == "doctor") {
      await Doctor.findOneAndDelete({ user: user._id });
    }
    
    // 🔥 Delete user
    await User.findByIdAndDelete(user._id);
    res.status(200).json({ message:  "User and related data deleted successfully!" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
  
}

async function updateUser(req, res) {
  const {id} = req.params;
  const toUpdates = req.body;

  // ✅ Check if ID is valid
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }; 

  try {
    // Find user by ID and apply updates from request body
    const updatedUser = await User.findByIdAndUpdate(id, toUpdates, {
      returnDocument: 'after',          // Returns the modified document
      runValidators: true // Ensures updates follow schema rules
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found."});
    }
    res.status(200).json({
      message: "User updated successfully",
      user: updatedUser
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Update failed', error: error.message });
  }
}

module.exports = {
  getAllUser, 
  deleteUser,
  updateUser
};