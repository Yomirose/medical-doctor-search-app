"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loginState = localStorage.getItem("isLoggedIn");
    if (loginState) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <header className="font-sans">
      <div className="flex justify-between items-center px-6 pt-6 md:pt-14">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-primary text-2xl font-bold cursor-pointer">
            <span className="text-black">Care</span>Sphere
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-4 text-xl cursor-pointer">
          <Link href="/" className="text-blue-500 underline hover:text-blue-800">Home</Link>
          <Link href="#">About</Link>
          <Link href="/login">Appointments</Link>
          <Link href="#">History</Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-3">

          {!isLoggedIn ? (
            <>
              <Link href="/login">
                <button className="cursor-pointer hover:border-blue-800 border-2 border-primary rounded-full text-lg font-semibold text-primary w-24 h-10">
                  Log in
                </button>
              </Link>

              <Link href="/register">
                <button className="cursor-pointer hover:bg-blue-800  bg-primary text-white rounded-full text-lg font-semibold w-24 h-10">
                  Sign up
                </button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/dashboard">
                <button className="bg-green-500 text-white rounded-full w-28 h-10">
                  Dashboard
                </button>
              </Link>

              {/* <button
                onClick={handleLogout}
                className="bg-red-500 text-white rounded-full w-24 h-10"
              >
                Logout
              </button> */}
            </>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <XMarkIcon className="w-8 h-8 text-primary" />
          ) : (
            <Bars3Icon className="w-8 h-8 text-primary" />
          )}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pt-6 text-lg">

          <Link href="/">Home</Link>
          <Link href="#">About</Link>
          <Link href="#">Appointments</Link>
          <Link href="#">History</Link>

          {!isLoggedIn ? (
            <>
              <Link href="/login">
                <button className="border-2 border-primary rounded-full text-primary h-10 w-full">
                  Log in
                </button>
              </Link>

              <Link href="/register">
                <button className="bg-primary text-white rounded-full h-10 w-full">
                  Sign up
                </button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/dashboard">
                <button className="bg-green-500 text-white rounded-full h-10 w-full">
                  Dashboard
                </button>
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white rounded-full h-10 w-full"
              >
                Logout
              </button>
            </>
          )}

        </div>
      )}
    </header>
  );
}

export default Header;