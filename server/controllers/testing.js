// const Doctor = require("../models/Doctor");

// async function searchDoctors(req, res) {
//   try {

//     const {
//       longitude,
//       latitude,
//       specialty,
//       distance = 10000 // 10km default
//     } = req.query;

//     if (!longitude || !latitude) {
//       return res.status(400).json({
//         message: "Longitude and latitude are required"
//       });
//     }

//     const query = {
//       verificationStatus: "approved",
//       isVerified: true,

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

//     // specialty filter
//     if (specialty) {
//       query.medicalSpecialty = specialty;
//     }

//     const doctors = await Doctor.find(query)
//       .populate("user", "name email");

//     res.status(200).json(doctors);

//   } catch (error) {
//     res.status(500).json({
//       message: error.message
//     });
//   }
// }
// module.exports = searchDoctors;