import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>


      {/* Navigation */}
      <div className="flex flex-wrap gap-5 mb-10">

        <Link
          to="/dashboard/car_info"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Add Car
        </Link>


        <Link
          to="/dashboard/mangeCar"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Manage Cars
        </Link>


        <Link
          to="/dashboard/myBookings"
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
        >
          Manage Booking
        </Link>

      </div>



      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            Total Cars
          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-3">
            25
          </p>
        </div>



        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            Total Bookings
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-3">
            120
          </p>
        </div>



        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            Revenue
          </h2>

          <p className="text-4xl font-bold text-purple-600 mt-3">
            $5000
          </p>
        </div>


      </div>



      {/* Recent Booking */}
      <div className="bg-white mt-10 p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold mb-5">
          Recent Booking
        </h2>


        <table className="w-full">

          <thead>
            <tr className="border-b">

              <th className="text-left p-3">
                User
              </th>

              <th className="text-left p-3">
                Car
              </th>

              <th className="text-left p-3">
                Status
              </th>

            </tr>
          </thead>


          <tbody>

            <tr className="border-b">

              <td className="p-3">
                Rahul
              </td>

              <td className="p-3">
                BMW
              </td>

              <td className="p-3 text-green-600">
                Confirmed
              </td>

            </tr>


            <tr>

              <td className="p-3">
                Amit
              </td>

              <td className="p-3">
                Audi
              </td>

              <td className="p-3 text-yellow-600">
                Pending
              </td>

            </tr>


          </tbody>

        </table>

      </div>


    </div>
  );
}

export default AdminDashboard;