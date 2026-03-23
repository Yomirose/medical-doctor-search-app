"use client";
import Image from "next/image";
import Ward from "../assets/Ward.jpg";
import { FaArrowRight } from "react-icons/fa6";



function Feactures() {
  return (
    <div className="px-6 sm:px-10 lg:px-28 py-16 bg-white">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <p className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
          The Future <br /> of <span className="text-primary cursor-pointer">Quality Health</span> 
          </p>

          <p className="text-base font-normal py-4 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Nec risus feugiat lectus risus sed ullamcorper. Auctor semper fermentum volutpat integer vel. 
            In rhoncus elementum nunc, malesuada mi sed. Nibh est sit lobortis id semper. 
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Nec risus feugiat lectus risus sed ullamcorper. Auctor semper fermentum volutpat integer vel. 
            In rhoncus elementum nunc,
            malesuada mi sed. Nibh est sit lobortis id semper. <br />
          </p> <br />
          <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Nec risus feugiat lectus risus sed ullamcorper. 
            sed. Nibh est sit lobortis id semper.
          </p>

          <a 
            href="#"
            className="inline-flex items-center gap-2 text-primary font-semibold mt-4 hover:gap-1 transition-all duration-300"
            >
              Learn More
              <FaArrowRight className="text-sm" />
          </a>
                

        </div>

        {/* RIGHT SIDE (CARD) */}
        <div className="w-full lg:w-1/2 ">
          <div className="bg-white w-full max-w-[590px] mx-auto  shadow-md">
              <Image
                src={Ward}
                alt="avatar"
                className=" w-[566px] h-[370px] rounded-2xl object-cover"
              />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Feactures