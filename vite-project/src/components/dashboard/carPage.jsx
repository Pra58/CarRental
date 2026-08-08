import React from "react";

function  CarPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">

        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">
            Luxury Cars
          </h1>
        </div>

        <div className="flex flex-col p-4 gap-2">

          <button className="text-left px-4 py-3 rounded-lg bg-blue-600 text-white">
            Dashboard
          </button>

          <button className="text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Add Car
          </button>

          <button className="text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Manage Cars
          </button>

          <button className="text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Bookings
          </button>

          <button className="text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Logout
          </button>

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        <h1 className="text-3xl font-bold mb-8">
          Admin Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500">Total Cars</h2>
            <p className="text-4xl font-bold mt-2">24</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500">Bookings</h2>
            <p className="text-4xl font-bold mt-2">156</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500">Revenue</h2>
            <p className="text-4xl font-bold mt-2">$45K</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500">Available Cars</h2>
            <p className="text-4xl font-bold mt-2">18</p>
          </div>

        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl shadow mt-10 p-6">

          <h2 className="text-2xl font-semibold mb-5">
            Recent Bookings
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left py-3">Customer</th>
                <th className="text-left py-3">Car</th>
                <th className="text-left py-3">Status</th>
                <th className="text-left py-3">Amount</th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">

                <td className="py-4">Prakash</td>
                <td>BMW X5</td>
                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    Confirmed
                  </span>
                </td>
                <td>$240</td>

              </tr>

              <tr className="border-b">

                <td className="py-4">Rahul</td>
                <td>Audi A6</td>
                <td>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                    Pending
                  </span>
                </td>
                <td>$180</td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default CarPage;