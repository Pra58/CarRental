import React from "react";
import { assets } from "../assets/assets";

function Baneer() {
  return (
    <div className="bg-blue-600 w-full rounded-2xl px-5 py-8 sm:px-8 md:px-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-white">

      {/* Content */}
      <div className="flex-1 text-center lg:text-left">

        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
          Do You Own a Luxury Car?
        </h3>

        <p className="text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
          Monetize your vehicle effortlessly by listing it on CarRental.
          We take care of insurance, driver verification and secure payments,
          so you can earn passive income stress-free.
        </p>

        <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100">
          List Your Car
        </button>

      </div>


      {/* Image */}
      <div className="flex-1 flex justify-center lg:justify-end">

        <img
          src={assets.banner_car_image}
          alt="Luxury Car"
          className="w-full max-w-sm sm:max-w-md"
        />

      </div>

    </div>
  );
}

export default Baneer;