"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Loading from "../../components/Loading"
import axios from "axios"
import { FaEye, FaEyeSlash } from "react-icons/fa";


function page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [successLoginMessage, setSuccessLoginMessage] = useState("");
  const [loginErrorMessage, setLoginErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    // clear old messages
    setSuccessLoginMessage("");
    setLoginErrorMessage("");
  
    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        {
          email,
          password
        }, {
          withCredentials: true
        }
      );
  
      console.log(res.data);
  
      // Save token
      localStorage.setItem("token", res.data.token);
      setSuccessLoginMessage(res.data.message);

  
      // Redirect
      router.push("/dashboard");
  
    } catch (error) {
      console.error(error.response?.data || error.message);

      setLoginErrorMessage(
        error.response?.data?.message || "Login failed"
      );
  
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        {/* Success Message */}
          {successLoginMessage && (
            <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-center font-medium">
              {successLoginMessage}
            </div>
          )}

        {/* Error Message */}
          {loginErrorMessage && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center font-medium">
              {loginErrorMessage}
            </div>
          )}
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-xl shadow-md w-[350px]"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full mb-4 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email" 
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="border p-2 w-full mb-4 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
             <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-5 -translate-y-1/2 text-sm text-blue-600 font-medium"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <div className="flex justify-between">
            <div>
            <button
              disabled={isLoading}
              className="cursor-pointer hover:bg-blue-800 bg-primary text-white py-2 px-4  rounded"
            >
              {isLoading ? <Loading /> : "Login"}
            </button>
            </div>

          <div className="mt-2">
          <a 
            className=" cursor-pointer hover:bg-blue-800 bg-primary text-white py-2 px-4 rounded"
            href="/register">
              Sign Up
            </a>
          </div>
          </div>
        </form>
      </div>  
    </div>
  );
}

export default page