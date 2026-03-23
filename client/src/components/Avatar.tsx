"use client";
import Image, {StaticImageData } from "next/image";

type AvatarProps = {
  reviewers: {
    id: number;
    name: string;
    image: string | StaticImageData;
  }[];
};


function Avatar({ reviewers }: AvatarProps) {
  return (
    <div className="flex items-center gap-4">
    {/* Profile Images */}
    <div className="flex -space-x-3">
        {reviewers.map((user) => (
          <Image
            key={user.id}
            src={user.image}
            alt={user.name}
            width={35}
            height={35}
            className="rounded-full border-2 border-white object-cover"
          />
        ))}
      </div>
        <p className="font-semibold text-base">
          {reviewers.length}+ Reviews
        </p>
    </div>
  );
}

export default Avatar