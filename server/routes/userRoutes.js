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
const {createAppointment, getAllAppointments, getMyAppointments, getDoctorAppointments, 
  updateAppointmentStatus, deleteAppointment} = require("../controllers/appointment");
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many login attempts. Try again later."
});


// ROUTES
router.post("/register", register);
router.post("/login", loginLimiter, loginUser);
router.post("/appointments", protectData, createAppointment);
router.post("/logout", protectData, logoutUser);

router.get("/all", protectData, isAdmin, getAllUser);
router.get("/doctors", protectData, getAllDoctors);
router.get("/patients", protectData, getAllPatients);
router.get("/search-doctors", searchDoctors);
router.post("/appointments", protectData, createAppointment);
router.get("/appointments", protectData, getAllAppointments);
router.get("/appointments/me", protectData, getMyAppointments);
router.get("/appointments/doctor", protectData, getDoctorAppointments);

router.delete("/users/:id", protectData, isAdmin, deleteUser);
router.delete("/appointments/:id", protectData, deleteAppointment);

router.put("/update/:id", updateUser);
router.put("/appointments/:id", protectData, updateAppointmentStatus);



module.exports = router;