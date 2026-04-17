const express = require("express");
const router = express.Router();

const register = require("../controllers/auth");
const getAllUser = require("../controllers/getAllUser");
const getAllDoctors = require("../controllers/getAllDoctors");
const getAllPatients = require("../controllers/getAllPatients");

// ROUTES
router.post("/register", register);
router.get("/all", getAllUser);
router.get("/doctors", getAllDoctors);
router.get("/patients", getAllPatients);



module.exports = router;