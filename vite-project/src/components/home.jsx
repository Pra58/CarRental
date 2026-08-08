import React from "react";
import { dummyCarData } from "../assets/assets";
import Nav from "../nav";
import Hero from "../hero";
import CarFuture from "./CarFuture";
import Baneer from "./Baner";
import Testimonial from "./Testimonial";
import Title from "./Title";
import Footer from "./footer";
import Bootam from "./butoom";
import CarDetails from "./CarDetails";


function Home() {
  return (
    <div className="bg-gray-200 min-h-screen  " >
      <Nav />
      <Hero />
      <Title  title="Featured Vehicles" subtitle="Explore our selection of premium vehicles available for your next adventure"/>



      
        <div className="max-w-7xl mx-auto px-6 mt-10">
          <div className="flex  justify-center gap-8">
            {dummyCarData.slice(0, 4).map((car, index) => (
              <CarFuture key={index} car={car} />
            ))}
          </div>
        </div>
      

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <Baneer />
      </section>

      {/* Testimonial Title */}
      <section className="py-8">
              <Title  title="What Our Customers Say
" subtitle=" Discover why discerning travelers choose StayVenture for their luxury accommodations around the world.

"/>

      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex flex-col  justify-center gap-8">
          <Testimonial />
          <Title   title="Never Miss a Deal!" subtitle="Subscribe to get the latest offers, new arrivals, and exclusive discounts

"/>      <div className="px-5 py-8">
          <Footer />
          <Bootam/>
          
          
          </div>

          
        </div>
      </section>
    </div>
  );
}

export default Home;