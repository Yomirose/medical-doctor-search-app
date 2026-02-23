"use client";
import Image from "next/image";
import Test from "../assets/test.svg";
import Lungs from "../assets/lungs.svg";
import Suppliment from "../assets/suppliment.svg";
import Mental from "../assets/mental.svg";

function Cards() {
  return (
    <div>
      <div className=" bg-white relative z-30 pt-20 sm:pt-20 sm:px-8 lg:px-28 sm:py-20 lg:py-28">
        <h1 className="font-bold text-3xl md:text-4xl mb-12 lg:mb-20 lg:text-5xl text-center lg:text-left">Our Consulting Specialists</h1>
        
        {/* Cards container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 place-items-center">
          <div className=" bg-white border-gray-500 flex flex-col justify-center border rounded-xl w-full max-w-[285px] h-[285px]">
              <div className=" mx-6 flex justify-center bg-tertiary rounded-full  h-[82px] w-[82px] items-center">
                <Image
                    src={Test}
                    alt="tests"
                  className="w-11 h-11"
                />
              </div>
              <h1 className="mt-6 font-bold text-2xl mx-6">Covid-19 Test</h1>
              <p className="text-gray-500 text-base font-normal mt-2 mx-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
          </div> {/* end of card one */}

          <div className=" bg-primary flex flex-col justify-center rounded-xl w-full max-w-[285px] h-[285px]">
              <div className=" mx-6 flex justify-center bg-tertiary rounded-full h-[82px] w-[82px] items-center">
                <Image
                    src={Lungs}
                    alt="tests"
                  className="w-11 h-11"
                />
              </div>
              <h1 className="mt-6 font-bold text-white text-2xl mx-6">Heart Lungs</h1>
              <p className="text-gray-100 text-base font-normal mt-2 mx-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
          </div> {/* end of card two */}

          <div className=" bg-white border-gray-500 flex flex-col justify-center border rounded-xl w-full max-w-[285px] h-[285px]">
              <div className=" mx-6 flex justify-center bg-tertiary rounded-full h-[82px] w-[82px] items-center">
                <Image
                    src={Suppliment}
                    alt="tests"
                  className="w-11 h-11"
                />
              </div>
              <h1 className="mt-6 font-bold text-2xl mx-6">Suppliment</h1>
              <p className="text-gray-500 text-base font-normal mt-2 mx-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
          </div> {/* end of card three */}

          <div className=" bg-white border-gray-500 flex flex-col justify-center border rounded-xl w-full max-w-[285px] h-[285px]">
              <div className=" mx-6 flex justify-center bg-tertiary rounded-full h-[82px] w-[82px] items-center">
                <Image
                    src={Mental}
                    alt="tests"
                  className="w-11 h-11"
                />
              </div>
              <h1 className="mt-6 font-bold text-2xl mx-6">Mental Health</h1>
              <p className="text-gray-500 text-base font-normal mt-2 mx-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
          </div> {/* end of card four */}
        </div> {/* end of cards contatine*/}
      </div>
    </div>
  )
}

export default Cards