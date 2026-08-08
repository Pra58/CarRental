import React from "react";

function Footer() {
  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 py-6 px-4  rounded-2xl">

      <input
        type="text"
        placeholder="Enter your Email id"
        className="w-full sm:w-96 border rounded-lg px-4 py-3 outline-none"
      />

      <button className="bg-blue-600 text-white px-10 py-3 rounded-lg w-full sm:w-auto">
        Subscribe
      </button>

    </div>
  );
}

export default Footer;