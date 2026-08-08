import { useEffect, useState } from "react";
import Title from "./Title";
import { dummyMyBookingsData } from "../assets/assets";

function Booking() {
  const [booking, setBooking] = useState([]);

  useEffect(() => {
    setBooking(dummyMyBookingsData);
  }, []);

  return (
        <div className="flex  flex-col ">
      <Title
        title="My Booking"
        subtitle="View and manage all your car bookings"
       />
            <div className=" max-w-7xl mx-auto px-6 md:px-10 py-10">

      <div className="mt-8 space-y-6  ">

        {booking.map((item) => (

          <div
            key={item.id}
            className="border rounded-2xl shadow-sm hover:shadow-lg transition p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >

            {/* Left */}
            <div className="flex gap-5">

              <img
                src={item.car.image}
                alt={item.car.brand}
                className="w-52 h-32 object-cover rounded-xl"
              />

              <div>

                <h2 className="text-2xl font-bold">
                  {item.car.brand} {item.car.model}
                </h2>

                <p className="text-gray-500 mt-2">
                  {item.car.year} • {item.car.category} • {item.car.location}
                </p>

                <div className="mt-4 space-y-1 text-sm text-gray-600">

                  <p>
                    <span className="font-semibold">Pickup:</span>{" "}
                    {item.pickupDate}
                  </p>

                  <p>
                    <span className="font-semibold">Return:</span>{" "}
                    {item.returnDate}
                  </p>

                </div>

              </div>

            </div>

            {/* Right */}
            <div className="text-left md:text-right ml-44 ">

              <h3 className="text-2xl font-bold text-blue-600">
                ${item.car.pricePerDay}
                <span className="text-base text-gray-500"> / day</span>
              </h3>

              <span
                className={`inline-block mt-3 px-4 py-2 rounded-full text-sm font-semibold
                ${
                  item.status === "Confirmed"
                    ? "bg-green-100 text-green-700"
                    : item.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {item.status}
              </span>

              <button className="block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">
                View Booking
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
    </div>
  );
}

export default Booking;