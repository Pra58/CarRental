import React from "react";

function Title({ title, subtitle }) {
  return (
    <div className="flex flex-col items-center text-center px-4 py-8">
      
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
        {title}
      </h1>

      <p className="text-gray-500 text-base sm:text-lg mt-4 max-w-3xl">
        {subtitle}
      </p>

    </div>
  );
}

export default Title;