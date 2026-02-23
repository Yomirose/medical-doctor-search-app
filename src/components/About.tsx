"use client";
import Image from "next/image";
import { useState } from "react";
import Profile from "../assets/rosepic.jpeg";
import Rating from "../components/Rating";
import Avatar from "../components/Avatar";

function About() {

  const [reviewers, setReviewers] = useState([
    { id: 1, name: "Jane Cooper", image: Profile },
  ]);

  // function to simulate adding a review
  const addReview = () => {
    const newReviewer = {
      id: reviewers.length + 1,
      name: "New User",
      image: Profile, 
    };

    setReviewers([...reviewers, newReviewer]);
  };


  return (
    <div className="px-6 sm:px-10 lg:px-28 py-16">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <p className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            What <span className="text-primary">Our Member's</span> <br />
            Saying About Us
          </p>

          <p className="text-base font-normal py-4 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            <br className="hidden sm:block" />
            Sem velit viverra amet faucibus.
          </p>

          {/* User Avatar */}
          <Avatar reviewers={reviewers} />

          <button
            onClick={addReview}
            className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
          >
            Add Review
          </button>
        </div>

        {/* RIGHT SIDE (CARD) */}
        <div className="w-full lg:w-1/2">
          <div className="bg-white w-full max-w-[590px] mx-auto rounded-2xl shadow-md">
            
            <div className="px-6 sm:px-10 py-6 flex items-center gap-4">
              <Image
                src={Profile}
                alt="avatar"
                className="rounded-full w-10 h-10 object-cover"
              />

              <div>
                <p className="font-semibold">Jane Cooper</p>
                <p className="text-sm text-gray-500">12/4/17</p>
              </div>

              <div className="ml-auto">
                <Rating />
              </div>
            </div>

            <p className="text-base font-normal px-6 sm:px-10 pb-8 text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sem velit viverra amet faucibus. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Sem velit viverra amet faucibus.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default About;