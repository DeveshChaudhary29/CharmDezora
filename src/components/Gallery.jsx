import React from "react";

const Gallery = () => {
  return (
    <section id="gallery" className="py-16 px-8 bg-pink-100">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-12">
        Gallery
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-40 bg-white rounded-xl shadow-md"
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;