"use client";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="font-sans">
      <div className="flex justify-between items-center px-6 pt-6 md:pt-14">
        {/* Logo */}
        <h1 className="text-primary text-2xl font-bold cursor-pointer">
          <span className="text-black">E-</span>sheba
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-4 text-xl">
          <a className="text-blue-500 underline cursor-pointer hover:text-primary">Home</a>
          <a className="cursor-pointer hover:text-primary">About</a>
          <a className="cursor-pointer hover:text-primary">Application</a>
          <a className="cursor-pointer hover:text-primary">History</a>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-3">
          <button className="border-2 border-primary rounded-full text-lg font-semibold text-primary w-24 h-10">
            Log in
          </button>
          <button className="bg-primary text-white rounded-full text-lg font-semibold w-24 h-10">
            Sign up
          </button>
        </div>

        {/* Mobile Menu Icon */}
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
          <a className="text-blue-500 underline">Home</a>
          <a>About</a>
          <a>Application</a>
          <a>History</a>

          <button className="border-2 border-primary rounded-full text-primary h-10">
            Log in
          </button>
          <button className="bg-primary text-white rounded-full h-10">
            Sign up
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
