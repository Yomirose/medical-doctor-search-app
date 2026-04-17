const Patient = require("../models/Patient");

async function getAllPatients(req, res) {
  try {
    const patients = await Patient.find().populate("user", "-password");

    res.status(200).json(patients);
    
  } catch (error) {

    res.status(500).json({message: error.message});
  }
  
}
module.exports = getAllPatients;