import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/home";
import Car from "./components/car";
import Booking from "./components/booking";
import CarDetails from "./components/CarDetails";

import Dashboard from "./components/dashboard";
import CarPage from "./components/dashboard/carPage";
import ManageCars from "./components/dashboard/mangeCar";


function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/car" element={<Car />} />

      <Route path="/myBookings" element={<Booking />} />

      <Route path="/car/:id" element={<CarDetails />} />


      {/* Dashboard Parent Route */}
      <Route path="/dashboard" element={<Dashboard />}>

        <Route 
          path="car_info" 
          element={<CarPage />} 
        />

        <Route 
          path="mangeCar" 
          element={<ManageCars />} 
        />
        <Route 
          path="myBookings" 
          element={<ManageCars />} 
        />

      </Route>


    </Routes>
  );
}

export default App;