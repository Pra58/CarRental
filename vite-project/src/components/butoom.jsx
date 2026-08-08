import React from "react";
import { assets } from "../assets/assets";

function Bootam() {
  return (
    <footer className="px-10 md:px-20 py-16 text-gray-600">

      <div className="flex flex-col md:flex-row justify-between gap-10">

        {/* Left */}
        <div className="max-w-sm">

          <div className="flex items-center gap-2">
            <img 
              src={assets.logo} 
              className="w-12"
              alt="logo"
            />

            <h1 className="text-3xl font-bold text-gray-700">
              CarRental
            </h1>
          </div>


          <p className="mt-5 text-lg leading-8">
            Premium car rental service with a wide selection of
            luxury and everyday vehicles for all your driving
            needs.
          </p>


          <div className="flex gap-6 mt-8 text-2xl">

            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-regular fa-envelope"></i>

          </div>

        </div>



        {/* Quick Links */}
        <div>

          <h2 className="text-xl font-semibold text-black mb-5">
            QUICK LINKS
          </h2>

          <ul className="space-y-4 text-lg">
            <li>Home</li>
            <li>Browse Cars</li>
            <li>List Your Car</li>
            <li>About Us</li>
          </ul>

        </div>




        {/* Resources */}
        <div>

          <h2 className="text-xl font-semibold text-black mb-5">
            RESOURCES
          </h2>

          <ul className="space-y-4 text-lg">
            <li>Help Center</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Insurance</li>
          </ul>

        </div>



        {/* Contact */}
        <div>

          <h2 className="text-xl font-semibold text-black mb-5">
            CONTACT
          </h2>


          <ul className="space-y-4 text-lg">

            <li>1234 Luxury Drive</li>
            <li>San Francisco, CA 94107</li>
            <li>+1 234 567890</li>
            <li>info@example.com</li>

          </ul>

        </div>


      </div>



      {/* Bottom */}

      <div className="border-t mt-14 pt-8 flex flex-col md:flex-row justify-between text-lg">

        <p>
          © 2026 Brand. All rights reserved.
        </p>


        <div className="flex gap-5">
          <span>Privacy</span>
          <span>|</span>
          <span>Terms</span>
          <span>|</span>
          <span>Cookies</span>
        </div>


      </div>


    </footer>
  )
}

export default Bootam;