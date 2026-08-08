import React from "react";
import Nav from "../nav";
import { Outlet } from "react-router-dom";
import AdminDashboard from "./dashboard/adminDashbord";

function Dashboard() {
  return (
    <div>

      <Nav />

      <div className="p-10">

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>


        <p className="mt-4">
          Welcome to Dashboard
        </p>


        {/* Child Routes Show Here */}
        <Outlet />
      </div>
      <div><AdminDashboard /></div>

    </div>
  );
}

export default Dashboard;