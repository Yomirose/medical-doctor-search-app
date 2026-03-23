"use client";
import Image from "next/image";
import Surgical from "../assets/surgical.jpg";
import { IoMdCheckmark } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";


function Project() {
  return (
    <div className="bg-white">
      {/* project section */}
            <div className=" px-6 sm:px-10 lg:px-28 py-16">
              <div className="flex flex-col lg:flex-row items-center gap-12">
      
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <Image
                    src={Surgical}
                    alt="surgical room"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
      
                {/* Text Section */}
                <div className="w-full lg:w-1/2">
                  <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl">
                    Why You Choose Us?
                  </h1>
                  <div className="mt-8 space-y-4 text-base"> 
                    {[
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                    ].map((text, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <IoMdCheckmark className="text-primary mt-1  border border-transparent hover:border-primary " />
                        <p>{text}</p>
                      </div>
                    ))}
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-primary font-semibold mt-4 hover:gap-1 transition-all duration-300"
                    >
                      Learn More
                      <FaArrowRight className="text-sm" />
                    </a>
      
                  </div>
                </div>
              </div>
            </div> {/* end of the project div */}
    </div>
  )
}

export default Project