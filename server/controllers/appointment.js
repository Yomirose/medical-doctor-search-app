const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient")


// Create Appointment
async function createAppointment(req, res) {
  try {
    const { doctor, date, time, reason } = req.body;

    if (!doctor || !date || !time) {
      return res.status(400).json({
        message: "Doctor, date and time are required."
      });
    }

    // Find logged-in patient
    const patient = await Patient.findOne({
      user: req.user.id
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found."
      });
    }

    // Check doctor
    const doctorExists = await Doctor.findOne({
      _id: doctor,
      isVerified: true,
      verificationStatus: "approved"
    });


    if (!doctorExists) {
      return res.status(404).json({
        message: "Doctor not found or not verified."
      });
    }

    // Prevent booking in the past
    const appointmentDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (appointmentDate < today) {
      return res.status(400).json({
        message: "Appointment date cannot be in the past."
      });
    }

    // Prevent double booking
    const existingAppointment = await Appointment.findOne({
      doctor,
      date,
      time,
      status: {
        $in: ["pending", "confirmed"]
      }
    });

    if (existingAppointment) {
      return res.status(400).json({
        message: "This time slot has already been booked."
      });
    }

    const appointment = await Appointment.create({
      patient: patient._id,
      doctor,
      date,
      time,
      reason
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate({
        path: "patient",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .populate({
        path: "doctor",
        populate: {
          path: "user",
          select: "name email"
        }
      });

    res.status(201).json({
      message: "Appointment booked successfully.",
      appointment: populatedAppointment
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

// Get all appointments
async function getAllAppointments(req, res) {
  try {

    const appointments = await Appointment.find()
      .populate({
        path: "patient",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .populate({
        path: "doctor",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .sort({ date: -1 });

    res.status(200).json(appointments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

// Get logged-in patient's appointments
async function getMyAppointments(req, res) {
  try {

    const patient = await Patient.findOne({
      user: req.user.id
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found."
      });
    }

    const appointments = await Appointment.find({
      patient: patient._id
    })
      .populate({
        path: "doctor",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .sort({ date: -1 });

    res.status(200).json(appointments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

// Get doctor's appointments
async function getDoctorAppointments(req, res) {
  try {

    const doctor = await Doctor.findOne({
      user: req.user.id
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found."
      });
    }

    const appointments = await Appointment.find({
      doctor: doctor._id
    })
      .populate({
        path: "patient",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .sort({ date: 1 });

    res.status(200).json(appointments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

// Update appointment status (Confirm / Cancel)
async function updateAppointmentStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = [
      "pending",
      "confirmed",
      "cancelled",
      "completed"
    ];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status"
      });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedAppointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    const appointment = await Appointment.findById(updatedAppointment._id)
      .populate({
        path: "patient",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .populate({
        path: "doctor",
        populate: {
          path: "user",
          select: "name email"
        }
      });

    res.status(200).json({
      message: "Status updated",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

// Delete Appointment
async function deleteAppointment(req, res) {
  try {
    const { id } = req.params;
    const patient = await Patient.findOne({
      user: req.user.id
    });
    
    if (!patient) {
      return res.status(403).json({
        message: "Only patients can delete appointments."
      });
    }
    
    const deleted = await Appointment.findOneAndDelete({
      _id: id,
      patient: patient._id
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.status(200).json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
module.exports = {
  createAppointment,
  getAllAppointments,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  deleteAppointment
};