"use client";
import { FaArrowRight } from "react-icons/fa";

function Footer() {
  return (
    <div className="bg-white">
      
      <div className="bg-primary max-w-[1130px] w-full h-[300px] rounded-2xl mx-auto">
        
        <div className="flex flex-col items-center justify-center h-full text-center">
          
          <p className="font-semibold text-4xl text-white">
            Subscribe To Our Newsletter
          </p>

          {/* Search Bar */}
          <div
            className="mt-8 bg-white shadow-md w-full max-w-[540px] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-2 p-3 sm:p-1 rounded-xl sm:rounded-full"
          >
            {/* Input */}
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full outline-none px-4 py-3 sm:py-2 rounded-lg sm:rounded-full"
            />

            {/* Button */}
            <button
              className="bg-primary text-white px-6 py-3 sm:p-3 rounded-lg sm:rounded-full flex items-center justify-center w-full sm:w-auto"
            >
              <FaArrowRight size={14} />
            </button>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-28 bg-primary overflow-hidden">
        <div className="w-full flex flex-col md:flex-row justify-between gap-12 text-white py-16 px-6 md:px-24">

          {/* Column 1 */}
          <div className="max-w-md">
            <h1 className="font-semibold text-2xl">E-sheba</h1>
            <div className="pt-6 font-normal text-base">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Nec risus feugiat lectus risus sed ullamcorper. Auctor semper fermentum
              </p>

              <p className="mt-4">
                volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed.
                Nibh est sit lobortis id semper.
              </p>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h1 className="font-semibold text-2xl">Useful Links</h1>

            <div className="pt-6 font-medium text-base space-y-2">
              <p>About Us</p>
              <p>Privacy Policy</p>
              <p>Our Mission</p>
              <p>Our Team</p>
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <h1 className="font-semibold text-2xl">Address</h1>

            <div className="w-full rounded-xl overflow-hidden shadow-lg pt-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.46310521415!2d3.1191400350050253!3d6.5483693758253985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1764628831291!5m2!1sen!2sng"
                className="w-full h-[160px] border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div> {/* COLUMN DIV*/}

        {/* Footer Bottom */}
        <div className="px-6 md:px-24 my-10 text-center text-white">
          <hr />
          <p className="text-base font-normal my-3">
            © <span className="italic">All Rights Reserved</span>
          </p>
        </div>
      </div>{/* FOOTER DIV*/}

    </div>
  );
}

export default Footer;