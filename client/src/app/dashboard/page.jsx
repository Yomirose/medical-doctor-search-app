"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiCalendar, FiClipboard, FiFileText, FiSearch, FiStar } from "react-icons/fi";
import Link from "next/link";
import Loading from "../../components/Loading";
import axios from "axios";


function Dashboard() {
  const router = useRouter();
  const [searchLoading, setSearchLoading] = useState(false)

  const handleSearchDoctors = () => {
    setSearchLoading(true);

    setTimeout(() => {
      router.push("/doctors");
    }, 2000);
  }

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, []);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        "http://localhost:5000/api/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        },
        { withCredentials: true }
      );
  
      router.push("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const upcomingAppointments = [
    {
      id: 1,
      name: "Dr. John Smith",
      specialty: "Cardiologist",
      date: "Monday • 10:30 AM",
      rating: 4.8,
      avatar: "/avatars/doctor1.jpg",
    },
    {
      id: 2,
      name: "Dr. Emily Brown",
      specialty: "Pediatrician",
      date: "Wednesday • 2:00 PM",
      rating: 4.9,
      avatar: "/avatars/doctor2.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">
          Welcome Back, <span className="text-primary">Patient 👋</span>
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-400 text-white px-4 py-2 rounded hover:bg-red-500 transition cursor-pointer"
        >
          Logout
        </button>
      </div>

      {/* Find Doctors Card */}
      <div className="bg-white p-6 rounded-xl shadow mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">Find a Doctor</h2>
          <p className="text-gray-500">Search doctors by specialty, location, or name.</p>
        </div>
        <Link href="/doctors">
          <button
            onClick={handleSearchDoctors}
            disabled={searchLoading}
            className="cursor-pointer bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition w-full md:w-auto flex items-center justify-center gap-2"
          >
            {searchLoading ? (
              <Loading />
            ) : (
              <>
                <FiSearch size={18} />
                Search Doctors
              </>
            )}
          </button>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Book Appointment */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <FiCalendar className="text-primary text-2xl" />
            <h3 className="text-lg font-semibold">Book Appointment</h3>
          </div>
          <p className="text-gray-500">Schedule a visit with your preferred doctor.</p>
          
          <Link href="/doctors">
            <button className="mt-4 bg-primary text-white px-4 py-2 rounded  hover:bg-blue-800 cursor-pointer transition w-full">
              Book Now
            </button>
          </Link>
        </div>

        {/* My Appointments */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <FiClipboard className="text-primary text-2xl" />
            <h3 className="text-lg font-semibold">My Appointments</h3>
          </div>
          <p className="text-gray-500">View and manage upcoming visits.</p>
          <button className="mt-4 bg-primary text-white px-4 py-2 rounded  hover:bg-blue-800 cursor-pointer transition w-full">
            View
          </button>
        </div>

        {/* Medical History */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <FiFileText className="text-primary text-2xl" />
            <h3 className="text-lg font-semibold">Medical History</h3>
          </div>
          <p className="text-gray-500">Track your past consultations.</p>
          <button className="mt-4 bg-primary text-white px-4 py-2 rounded  hover:bg-blue-800 cursor-pointer transition w-full">
            View History
          </button>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Upcoming Appointments</h2>

        {upcomingAppointments.map((appt) => (
          <div key={appt.id} className="border p-4 rounded flex justify-between items-center hover:shadow transition mb-4">
            <div className="flex items-center gap-4">
              <img
                src={appt.avatar}
                alt={appt.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{appt.name}</p>
                <p className="text-gray-500">{appt.specialty}</p>
                <p className="text-sm text-gray-400">{appt.date}</p>
                <div className="flex items-center gap-1 mt-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={16} className={i < Math.floor(appt.rating) ? "fill-current" : "text-gray-300"} />
                  ))}
                  <span className="text-gray-500 ml-2 text-sm">{appt.rating}</span>
                </div>
              </div>
            </div>
            <button className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 cursor-pointer transition">
              Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;