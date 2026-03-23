"use client";

import { useState } from "react";

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    location: "Lagos",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Dr. Michael Lee",
    specialty: "Dermatologist",
    location: "Abuja",
    rating: 4.6,
  },
  {
    id: 3,
    name: "Dr. Emily Brown",
    specialty: "Pediatrician",
    location: "Ibadan",
    rating: 4.9,
  },
];

function page() {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Find a Doctor
      </h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by doctor or specialty..."
        className="border p-3 rounded w-full mb-8"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Doctor Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        {filteredDoctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white p-6 rounded-xl shadow"
          >

            <h2 className="text-xl font-semibold">
              {doctor.name}
            </h2>

            <p className="text-gray-500">
              {doctor.specialty}
            </p>

            <p className="text-gray-400 text-sm">
              📍 {doctor.location}
            </p>

            <p className="text-yellow-500 mt-2">
              ⭐ {doctor.rating}
            </p>

            <button className="mt-4 bg-primary text-white px-4 py-2 rounded w-full">
              Book Appointment
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}

export default page