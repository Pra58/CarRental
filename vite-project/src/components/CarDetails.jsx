import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets, dummyCarData } from "../assets/assets";

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);

  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");

  useEffect(() => {
    const selectedCar = dummyCarData.find((item) => item._id === id);
    setCar(selectedCar);
  }, [id]);

  if (!car) {
    return (
      <div className="text-center py-20 text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Back Button */}

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 mb-8"
      >
        <img
          src={assets.arrow_icon}
          alt=""
          className="w-5 rotate-180"
        />
        Back To All Cars
      </button>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT SECTION */}

        <div className="lg:col-span-2">

          <img
            src={car.image}
            alt={car.brand}
            className="w-full h-[450px] object-cover rounded-2xl"
          />

          <div className="bg-white shadow-lg rounded-2xl p-6 mt-6">

            <h1 className="text-4xl font-bold">
              {car.brand} {car.model}
            </h1>

            <p className="text-blue-600 text-2xl font-bold mt-3">
              ${car.pricePerDay} / Day
            </p>

            <p className="text-gray-500 mt-5 leading-7">
              {car.description}
            </p>

            
            

            <div className="grid grid-cols-2 items-center justify-center gap-4">

              <div className="bg-gray-100 rounded-xl p-4 flex gap-3" >
                <img src={assets.carIcon} alt="" />
                <span>{car.transmission}</span>
              </div>

              <div className="bg-gray-100 rounded-xl p-4 flex gap-3">
                <img src={assets.location_icon_colored} alt="" />
                <span>{car.location}</span>
              </div>

              <div className="bg-gray-100 rounded-xl p-4">
                { car.seating_capacity} Seat
              </div>

              <div className="bg-gray-100 rounded-xl p-4 gap-3 flex">
                <img src={assets.fuel_icon} alt=""  className="h-6"/>
                <h1>FUEL</h1>

              </div> 
              <div>
<h2 className="text-2xl font-bold mt-10 mb-5">
  Car Features
</h2>
            <div className="grid grid-cols-2 gap-2">
                
            {["360 Camera","Bluetooth","GPS","Heated Seats","Review Mirror"].map((item)=>(<div key={item}       className="flex items-center gap-3 border border-gray-200 rounded-xl p-4 hover:bg-blue-50 hover:border-blue-500 transition"
>{item}</div>))}</div>
                  
            </div>
            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div>

          <div className="bg-white shadow-lg rounded-2xl p-6 sticky top-24">

            <h2 className="text-2xl font-bold mb-6">
              Book This Car
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Pickup Location"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full border rounded-lg p-3 outline-none"
              />

              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full border rounded-lg p-3 outline-none"
              />

              <input
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full border rounded-lg p-3 outline-none"
              />

              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full border rounded-lg p-3 outline-none"
              />

              <input
                type="time"
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full border rounded-lg p-3 outline-none"
              />              <div className="border-t pt-5 space-y-3">

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Price / Day
                  </span>

                  <span className="font-semibold">
                    ${car.pricePerDay}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Insurance
                  </span>

                  <span className="font-semibold text-green-600">
                    Free
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Tax
                  </span>

                  <span className="font-semibold">
                    $15
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-xl font-bold">

                  <span>Total</span>

                  <span>
                    ${car.pricePerDay + 15}
                  </span>

                </div>

              </div>

              <button
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl text-lg font-semibold"
              >
                Book Now
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CarDetails;