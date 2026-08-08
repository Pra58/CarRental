import React from "react";

function Testimonial() {

  const reviews = [
    {
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      name: "Donald Jackman",
      role: "Graphic Designer",
    },
    {
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      name: "Richard Nelson",
      role: "Content Creator",
    },
    {
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
      name: "James Washington",
      role: "Co-founder",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4">

      {reviews.map((user, index) => (
        <div
          key={index}
          className="w-full flex flex-col items-center border border-gray-300 p-6 md:p-10 rounded-lg"
        >

          <img
            className="h-20 w-20 rounded-full object-cover"
            src={user.image}
            alt=""
          />

          <h2 className="text-lg text-gray-900 font-medium mt-3">
            {user.name}
          </h2>

          <p className="text-sm text-gray-500">
            {user.role}
          </p>


          {/* Stars */}
          <div className="flex mt-3 gap-1 text-orange-500">
            ⭐⭐⭐⭐⭐
          </div>


          <p className="text-center text-sm mt-4 text-gray-500">
            I've been using imagify for nearly two years, primarily for
            Instagram, and it has been incredibly user-friendly, making my
            work much easier.
          </p>

        </div>
      ))}

    </div>
  );
}

export default Testimonial;