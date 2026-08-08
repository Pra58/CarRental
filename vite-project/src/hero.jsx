import React, { useState } from "react";
import { assets, cityList } from "./assets/assets";

function Hero() {
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      location,
      pickupDate,
      returnDate,
    });
  };

  return (
    <section className="bg-gray-100 pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}
        <h1 className="text-center text-4xl md:text-6xl font-bold font-serif">
          Luxury Cars On Rent
        </h1>

        <p className="text-center text-gray-500 mt-3 text-lg">
          Find the perfect luxury car for your next trip.
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-full shadow-xl border border-gray-200 mt-12 px-8 py-6">

          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:flex-row items-center"
          >

            {/* Pickup Location */}
            <div className="flex-1 w-full px-5">

              <label className="text-xl font-semibold">
                Pickup Location
              </label>

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full mt-2 text-gray-500 outline-none bg-transparent"
                required
              >
                <option value="">
                  Please select location
                </option>

                {cityList.map((city) => (
                  <option
                    key={city}
                    value={city}
                  >
                    {city}
                  </option>
                ))}
              </select>

            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-16 bg-gray-300"></div>

            {/* Pickup Date */}
            <div className="flex-1 w-full px-5 mt-6 lg:mt-0">

              <label className="text-xl font-semibold">
                Pick-up Date
              </label>

              <input
                type="date"
                value={pickupDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full mt-2 outline-none text-gray-500"
                required
              />

            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-16 bg-gray-300"></div>

            {/* Return Date */}
            <div className="flex-1 w-full px-5 mt-6 lg:mt-0">

              <label className="text-xl font-semibold">
                Return Date
              </label>

              <input
                type="date"
                value={returnDate}
                min={pickupDate || new Date().toISOString().split("T")[0]}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full mt-2 outline-none text-gray-500"
                required
              />

            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              rounded-full
              h-16
              px-12
              flex
              items-center
              gap-3
              font-semibold
              text-lg
              transition-all
              duration-300
              hover:scale-105
              mt-6
              lg:mt-0
              "
            >
              <img
                src={assets.search_icon}
                alt=""
                className="w-6 h-6 brightness-0 invert"
              />

              Search
            </button>

          </form>

        </div>

        {/* Features */}

        
        {/* Car Image */}

        <div className="flex justify-center mt-10">

          <img
            src={assets.main_car}
            alt=""
            className="w-full max-w-6xl object-contain"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;