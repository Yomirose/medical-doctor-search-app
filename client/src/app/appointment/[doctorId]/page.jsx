"use client";
import { useState } from "react";
import axios from "axios";


function page() {
  const [formData, setFormData] = useState({
    doctor: "",
    date: "",
    time: "",
    reason: ""
  });

  const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(formData);

    try {

        const token = localStorage.getItem("token");

        const response = await axios.post(
            "http://localhost:5000/api/appointments",
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert(response.data.message);

        setFormData({
            doctor: "",
            date: "",
            time: "",
            reason: ""
        });

    } catch (error) {
        alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"> 
      <h2 className="text-2xl font-bold text-center mb-6">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
            <label className="block mb-1">
                Doctor ID
            </label>

            <input
                type="text"
                name="doctor"
                value={formData.doctor}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                placeholder="Doctor ID"
                required
            />
        </div>

        <div>
            <label className="block mb-1">
                Appointment Date
            </label>

            <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                required
            />
        </div>

        <div>
            <label className="block mb-1">
                Time
            </label>

            <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                required
            />
        </div>

        <div>
            <label className="block mb-1">
                Reason
            </label>

            <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                rows="4"
                placeholder="Reason for appointment"
            />
        </div>

        <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg cursor-pointer hover:bg-blue-800"
        >
            Book Appointment
        </button>

      </form>
      </div>
    </div>
  );
}

export default page