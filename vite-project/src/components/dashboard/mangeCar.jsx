import React, { useEffect, useState } from "react";
import { dummyCarData } from "../../assets/assets";
function ManageCars() {

  const [cars, setCars] = useState([]);

  useEffect(() => {
    setCars(dummyCarData);
  }, []);

  const deleteCar = (_id) => {
    setCars(cars.filter((car) => car._id !== _id));
  };

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        Manage Cars
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">Car</th>
              <th className="text-left p-4">Brand</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Status</th>
              <th className="text-center p-4">Action</th>

            </tr>

          </thead>

          <tbody>

            {cars.map((car) => (

              <tr
                key={car._id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4">
                  <img
                    src={car.image}
                    alt={car.brand}
                    className="w-24 h-16 object-cover rounded-lg"
                  />
                </td>

                <td className="p-4 font-medium">
                  {car.brand} {car.model}
                </td>

                <td className="p-4">
                  {car.category}
                </td>

                <td className="p-4 text-blue-600 font-semibold">
                  ${car.pricePerDay}/Day
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm
                    ${
                      car.isAvailable
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {car.isAvailable ? "Available" : "Booked"}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteCar(car._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}
 
export default ManageCars;