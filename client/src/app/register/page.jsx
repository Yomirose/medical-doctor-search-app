"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Loading from "../../components/Loading";
import axios from "axios"
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient", // default to patient
    // Doctor fields
    telephone: "",
    address: "",
    openingHours: "",
    medicalSpecialty: "",
    description: "",
    image: "",
    location: "",
    sameAs: "",
    // Patient optional fields
    profilePic: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

      // clear old messages
    setSuccessMessage("");
    setErrorMessage("");

  
    try {
      const res = await axios.post(
        "http://localhost:5000/api/register",
        formData
      );
  
      console.log(res.data);
  
      setSuccessMessage(res.data.message);
  
      setTimeout(() => {
        router.push("/login");
      }, 1500);
  
    } catch (error) {
      console.log(error.response?.data);

      setErrorMessage(
        error.response?.data?.message || "Something went wrong"
      );

    } finally {
      setLoading(false); // ALWAYS stop loading
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
      {/* Success Message */}
        {successMessage && (
          <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-center font-medium">
            {successMessage}
          </div>
        )}

      {/* Error Message */}
        {errorMessage && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center font-medium">
            {errorMessage}
          </div>
        )}  
      <h2 className="text-2xl font-bold text-center mb-6">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              required
            />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              required
                />
        </div>

      {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none pr-16"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 font-medium"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium mb-1">Register As</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
            >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            </select>
        </div>

        {/* Doctor-specific fields */}
        {formData.role === "doctor" && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Medical Specialty</label>
                <input
                  type="text"
                  name="medicalSpecialty"
                  placeholder="Specialty"
                  value={formData.medicalSpecialty}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
             </div>

            <div>
              <label className="block text-sm font-medium mb-1">Telephone</label>
                <input
                type="text"
                name="telephone"
                placeholder="Phone number"
                value={formData.telephone}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                required
                />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Clinic address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Opening Hours</label>
                <input
                  type="text"
                  name="openingHours"
                  placeholder="Mon-Fri 9am-5pm"
                  value={formData.openingHours}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                  />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="location e.g Lagos, UK etc"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Profile Image URL</label>
                <input
                  type="text"
                  name="image"
                  placeholder="Image URL"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
            </div>
                  
            <div>
              <label className="block text-sm font-medium mb-1">Description (optional)</label>
                <textarea
                  name="description"
                  placeholder="Short description about yourself"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Social Link (optional)</label>
                <input
                  type="text"
                  name="sameAs"
                  placeholder="Website or social link"
                  value={formData.sameAs}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                />
            </div>
          </>
        )}

        {/* Patient optional fields */}
        {formData.role === "patient" && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Phone (optional)</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Profile Image URL (optional)</label>
                <input
                  type="text"
                  name="profilePic"
                  placeholder="Profile picture URL"
                  value={formData.profilePic}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                />
            </div>
          </>
        )}

        <div className="flex justify-between">
          <div>
            <button
              type="submit"
              className=" bg-primary text-white py-2  px-4 rounded-lg hover:bg-blue-700 transition "
              disabled={loading}
            >
              {loading ? <Loading /> : "Register"}
            </button> 
          </div>  

          <div className="mt-2">
            <a
              href="/login"
              className="bg-primary text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </a>       
          </div>      
        </div> 
      </form>
      </div>
    </div>
  );
}

export default Register;