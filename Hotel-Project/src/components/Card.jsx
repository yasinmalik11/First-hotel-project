// RoomCard.jsx
import React from 'react';

function Card({ 
  image, 
  title, 
  description, 
  price, 
  amenities = [], 
  onBook 
}) {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      {/* Room Image */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Optional badge */}
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
          Popular
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5">
        {/* Room Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {amenities.map((amenity, idx) => (
            <span 
              key={idx}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
            >
              {amenity}
            </span>
          ))}
        </div>

        {/* Price & Button */}
        <div className="flex justify-between items-center mt-2">
          <div>
            <span className="text-2xl font-bold text-blue-600">${price}</span>
            <span className="text-gray-500 text-sm"> / night</span>
          </div>
          <button
            onClick={onBook}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;