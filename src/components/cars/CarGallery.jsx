
"use client";

import { useState } from "react";

export default function CarGallery({ car }) {
  const images = car.images?.length
    ? car.images
    : [car.image];

  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div>
      {/* Main image */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <img
          src={activeImage}
          alt={`${car.name || "Rental car"} - selected view`}
          className="h-[300px] w-full object-cover sm:h-[450px]"
        />
      </div>

      {/* Thumbnail images */}
      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveImage(image)}
            aria-label={`Show ${car.name || "vehicle"} image ${index + 1}`}
            aria-pressed={activeImage === image}
            className={`overflow-hidden rounded-xl border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
              activeImage === image
                ? "border-blue-900"
                : "border-transparent"
            }`}
          >
            <img
              src={image}
              alt={`${car.name} view ${index + 1}`}
              className="h-20 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
