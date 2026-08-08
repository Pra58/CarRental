import React from "react";
import { assets } from "../assets/assets";


import { Link } from "react-router-dom";
function CarFuture({ car }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden w-full hover:shadow-xl transition duration-300">
                  <Link to={`/car/${car._id}`}>

      {/* Car Image */}
      <div className="relative">
        <img  
          src={car.image}
          alt={car.model}
          className="w-full h-52 object-cover transition-transform duration-300 hover:scale-105"
        />

        {/* Available Badge */}
        {car.isAvaliable && (
          <p className="absolute top-3 left-3 bg-blue-600/90 text-white px-3 py-1 rounded-full text-sm">
            Available Now
          </p>
        )}

        {/* Price */}
        <p className="absolute bottom-3 right-3 bg-black/80 text-white px-4 py-2 rounded-xl">
          ${car.pricePerDay}/Day
        </p>
      </div>

      {/* Details */}
      <div className="p-4">
        <h2 className="text-xl font-semibold">
          {car.brand} {car.model}
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          {car.category} • {car.year}
        </p>

        {/* Row 1 */}
        <div className="flex justify-between items-center mt-4 text-sm">
          <div className="flex items-center gap-2">
            <img src={assets.users_icon} alt="" className="h-5" />
            <span>{car.seating_capacity} Seats</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.fuel_icon} alt="" className="h-5" />
            <span>{car.fuel_type}</span>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex justify-between items-center mt-3 text-sm">
          <div className="flex items-center gap-2">
            <img src={assets.carIcon} alt="" className="h-5" />
            <span>{car.transmission}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.location_icon} alt="" className="h-5" />
            <span>{car.location}</span>
          </div>
        </div>
      </div>
      </Link>
    </div>
  );
}

export default CarFuture;