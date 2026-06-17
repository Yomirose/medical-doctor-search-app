const express = require("express");
const router = express.Router();

const {register, loginUser} = require("../controllers/auth");
const { getAllUser, deleteUser, updateUser } = require("../controllers/users");
const getAllDoctors = require("../controllers/getAllDoctors");
const getAllPatients = require("../controllers/getAllPatients");
const isAdmin = require("../middleware/isAdmin");
const protectData = require("../middleware/auth");
const logoutUser = require("../controllers/logoutUser");
const searchDoctors = require("../controllers/searchDoctors");
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many login attempts. Try again later."
});


// ROUTES
router.post("/register", register);

router.post("/login", loginLimiter, loginUser);

router.get("/all", protectData, isAdmin, getAllUser);
router.get("/doctors", protectData, getAllDoctors);
router.get("/patients", protectData, getAllPatients);
router.get("/search-doctors", searchDoctors);

router.delete("/users/:id", protectData, isAdmin, deleteUser)

router.put("/update/:id", updateUser)

router.post("/logout", protectData, logoutUser);



module.exports = router;