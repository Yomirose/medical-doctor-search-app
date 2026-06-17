"use client";

import axios from "axios";
import { useState, useEffect } from "react";

function Page() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");

  const fetchDoctors = async () => {
    try {
      if (!navigator.geolocation) {
        alert("Geolocation is not supported");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const res = await axios.get(
              `http://localhost:5000/api/search-doctors?longitude=${longitude}&latitude=${latitude}`
            );

            console.log("Doctors:", res.data);

            setDoctors(res.data || []);
            setLoading(false);
          } catch (error) {
            console.log(error);
            setLoading(false);
          }
        },

        (error) => {
          console.log(error);
          setLoading(false);
        }
      );
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const searchDoctors = async () => {
    try {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          const res = await axios.get(
            `http://localhost:5000/api/search-doctors?longitude=${longitude}&latitude=${latitude}&specialty=${specialty}`
          );

          setDoctors(res.data || []);
        },

        (error) => {
          console.log(error);
        }
      );
    } catch (error) {
      console.log(error);
    }
  };

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.user?.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      doctor.medicalSpecialty
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading doctors...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Find a Doctor
      </h1>

      {/* Search by Name */}
      <input
        type="text"
        placeholder="Search doctor or specialty..."
        className="border p-3 rounded w-full mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Search by Specialty */}
      <div className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="e.g Cardiologist"
          className="border p-3 rounded w-full"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
        />

        <button
          onClick={searchDoctors}
          className="bg-primary text-white px-6 py-3 rounded"
        >
          Search
        </button>
      </div>

      {/* Doctor Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <img
                src={doctor.image}
                alt={doctor.user?.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <h2 className="text-xl font-semibold">
                {doctor.user?.name}
              </h2>

              <p className="text-gray-500">
                {doctor.medicalSpecialty}
              </p>

              <p className="text-gray-400 text-sm">
                🏥 {doctor.hospitalName}
              </p>

              <p className="text-gray-400 text-sm">
                📞 {doctor.telephone}
              </p>

              <p className="text-gray-400 text-sm">
                ⏰ {doctor.openingHours}
              </p>

              <p className="text-gray-400 text-sm">
                Experience: {doctor.yearsOfExperience || 0} years
              </p>

              {doctor.isVerified && (
                <p className="text-green-600 font-semibold mt-2">
                  ✓ Verified Doctor
                </p>
              )}

              <button className="mt-4 bg-primary text-white px-4 py-2 rounded w-full">
                Book Appointment
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center text-gray-500">
            No doctors found nearby.
          </div>
        )}
      </div>
    </div>
  );
}

export default Page;