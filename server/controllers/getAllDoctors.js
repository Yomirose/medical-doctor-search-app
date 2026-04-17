const Doctor = require("../models/Doctor");

async function getAllDoctors(req, res) {
  try {
    const doctors = await Doctor.find().populate("user", "-password");

    res.status(200).json(doctors);
    
  } catch (error) {

    res.status(500).json({message: error.message});
  }
  
}
module.exports = getAllDoctors;