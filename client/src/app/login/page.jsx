"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Loading from "../../components/Loading"

function page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);

  
  const handleLogin = (e) => {
    e.preventDefault();

    setLoading(true); // start loading


    // simulate API request
    setTimeout(() => {
      // Fake authentication (replace with API later)
      if (email && password) {
        // Save login state
        localStorage.setItem("isLoggedIn", "true");
        router.push("/dashboard");
      }
      setLoading(false);
    }, 2000);
    
  };
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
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

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />

        <button 
          disabled={isLoading}
          className="cursor-pointer hover:bg-blue-800 bg-primary text-white w-full py-2 rounded"
        >
          {isLoading ? <Loading /> : "Login"}
        </button>
      </form>
    </div>
  );
}

export default page