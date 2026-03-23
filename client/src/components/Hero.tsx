"use client";
import { useState } from "react";
import Image from "next/image";
import NameIcon from "../assets/name.svg";
import LocationIcon from "../assets/location.svg";
import Doctor from "../assets/doctor.png";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import Project from "../components/Project";
import Cards from "../components/Cards";
import About from "../components/About";
import Feactures from "../components/Feactures";


const doctors = ["Dr. John Doe", "Dr. Mary Smith", "Dr. Alex Johnson"];
const locations = ["Lagos", "Abuja", "Ibadan"];

function Hero() {
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState("Doctor's Name");
  const [selectedLocation, setSelectedLocation] = useState("Location");

  return (
    <div className="relative mt-10 overflow-hidden">
      
      {/* Background Circle (Desktop only) */}
      <div className="hidden lg:block absolute -z-10 top-24 right-52 w-[500px] h-[500px] bg-secondary rounded-full" />

      {/* Main Content */}
      <div className="relative px-4 sm:px-8 md:px-16 lg:px-32">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
          
          {/* Text Section */}
          <div className="w-full max-w-xl text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Find & Search Your <br />
              <span className="cursor-pointer hover:text-blue-800 relative inline-block text-primary">
                Favourite
                <svg
                  className="absolute left-0 -bottom-4 w-full h-6"
                  viewBox="0 0 200 40"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M5 25 Q100 5 195 25"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              Doctor
            </h1>

            <p className="text-gray-500 text-sm sm:text-base pt-4">
              Your health questions deserve quick answers.
              <br />
              Message experienced doctors and get reliable medical guidance instantly.
            </p>

            {/* Search Bar */}
            <div
              className="relative z-10 mt-8 bg-white rounded-2xl sm:rounded-full max-w-[540px] flex flex-col sm:flex-row items-stretch sm:items-center px-4 py-6 sm:py-1 gap-4 shadow-md">
              {/* Doctor Dropdown */}
              <div className="relative w-full">
                <button
                  onClick={() => setDoctorOpen(!doctorOpen)}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center gap-3">
                    <Image src={NameIcon} alt="Doctor" width={20} height={20} />
                    <span className="text-gray-600 text-sm">
                      {selectedDoctor}
                    </span>
                  </div>
                  <FiChevronDown
                    className={doctorOpen ? "transition-transform rotate-180" : "transition-transform"}
                  />
                </button>

                {doctorOpen && (
                  <ul className="absolute top-12 left-0 bg-white border rounded-lg w-full shadow">
                    {doctors.map((doctor) => (
                      <li
                        key={doctor}
                        onClick={() => {
                          setSelectedDoctor(doctor);
                          setDoctorOpen(false);
                        }}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {doctor}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-8 bg-gray-300" />

              {/* Location Dropdown */}
              <div className="relative w-full">
                <button
                  onClick={() => setLocationOpen(!locationOpen)}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={LocationIcon}
                      alt="Location"
                      width={20}
                      height={20}
                    />
                    <span className="text-gray-600 text-sm">
                      {selectedLocation}
                    </span>
                  </div>
                  <FiChevronDown
                    className={`transition-transform ${
                      locationOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {locationOpen && (
                  <ul className="absolute top-12 left-0 bg-white border rounded-lg w-full shadow">
                    {locations.map((location) => (
                      <li
                        key={location}
                        onClick={() => {
                          setSelectedLocation(location);
                          setLocationOpen(false);
                        }}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {location}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Search Button */}
              <button className="bg-primary text-white p-3 rounded-full self-center">
                <FiSearch size={20} />
              </button>
            </div>
          </div>

          {/* Doctor Image */}
          <div className="relative overflow-hidden lg:absolute lg:right-0 lg:top-0 z-10">
            <Image
              src={Doctor}
              alt="doctor"
              className="w-[260px] sm:w-[500px] lg:w-[900px]"
              priority
            />
          </div>
        </div>
      </div>

      {/* Stats / Timer Section */}
      <div className="relative mt-24">
        <div
          className="bg-primary text-white flex flex-col sm:flex-row gap-8 sm:gap-12 py-8 sm:h-[134px] items-center px-6 sm:px-32">
          {[
            { value: "24/7", label: "Online Support" },
            { value: "100+", label: "Doctors" },
            { value: "1M+", label: "Active Users" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-5">
              <div className="text-center sm:text-left">
                <p className="font-bold text-3xl sm:text-5xl">{item.value}</p>
                <p className="text-sm sm:text-base">{item.label}</p>
              </div>
              {i !== 2 && (
                <div className="hidden sm:block w-px h-10 bg-white/40" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Cards Section */}
      <Cards />

      {/* project section */}
      <Project />

      {/* About  section */}
      <About />

      {/* Feactures  section */}
      <Feactures />

    </div> /* end of the hero div */
  );
}
export default Hero;
