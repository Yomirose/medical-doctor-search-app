// const Doctor = require("../models/Doctor");

// async function searchDoctors(req, res) {
//   try {
//     const {
//       longitude,
//       latitude,
//       specialty,
//       distance = 10000
//     } = req.query;

//     if (!longitude || !latitude) {
//       return res.status(400).json({
//         message: "Longitude and latitude are required"
//       });
//     }

//     const query = {
//       location: {
//         $near: {
//           $geometry: {
//             type: "Point",
//             coordinates: [
//               Number(longitude),
//               Number(latitude)
//             ]
//           },
//           $maxDistance: Number(distance)
//         }
//       }
//     };

//     if (specialty) {
//       query.medicalSpecialty = {
//         $regex: specialty,
//         $options: "i"
//       };
//     }

//     const doctors = await Doctor.find(query)
//       .populate("user", "name email");

//     // console.log("Doctors found:", doctors.length);

//     res.status(200).json(doctors);

//   } catch (error) {
//     console.error("SEARCH ERROR:", error);

//     res.status(500).json({
//       message: error.message
//     });
//   }
// }

// module.exports = searchDoctors;

