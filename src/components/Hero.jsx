import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-pink-100 via-white to-purple-100 py-24 px-6 overflow-hidden">
      
      {/* Decorative Blur Circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
        
        {/* Left Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Preserving Your
            <span className="text-pink-600"> Beautiful Moments </span>
            in Resin 💎
          </h2>

          <p className="text-lg text-gray-600 mb-8">
            Handmade resin creations crafted with love — perfect for gifts,
            memories, and special occasions.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-pink-700 transition duration-300"
            >
              Order Now
            </a>

            <a
              href="#products"
              className="border-2 border-pink-600 text-pink-600 px-6 py-3 rounded-full hover:bg-pink-600 hover:text-white transition duration-300"
            >
              Explore Products
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1607083206325-caf1edba7a0f"
              alt="Resin Art"
              className="w-full h-[400px] object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;