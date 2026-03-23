"use client";
import { useState } from "react";
import { FaStar } from "react-icons/fa";

function Rating() {
  // Store each star individually as true/false
  const [stars, setStars] = useState<boolean[]>([false, false, false, false, false]);
  const [hover, setHover] = useState<number | null>(null);

  // Toggle the clicked star independently
  const handleClick = (index: number) => {
    const newStars = [...stars];
    newStars[index] = !newStars[index]; // toggle only the clicked star
    setStars(newStars);
  };

  return (
    <div className="ml-auto cursor-pointer">
      <div className="flex gap-1">
        {stars.map((active, index) => (
          <FaStar
            key={index}
            size={30}
            color={
              hover !== null
                ? index <= hover
                  ? "orange"
                  : "grey"
                : active
                ? "orange"
                : "grey"
            }
            onClick={() => handleClick(index)}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(null)}
          />
        ))}
      </div>
    </div>
  );
}

export default Rating;