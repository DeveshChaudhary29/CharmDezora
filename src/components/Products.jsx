import React from "react";

const products = [
  { name: "Custom Name Keychain", price: "₹299" },
  { name: "Resin Photo Frame", price: "₹799" },
  { name: "Initial Letter Pendant", price: "₹399" },
];

const Products = () => {
  return (
    <section id="products" className="py-16 px-8">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-12">
        Our Products
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg text-center hover:scale-105 transition duration-300"
          >
            <div className="h-40 bg-pink-100 rounded-xl mb-4"></div>
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-pink-600 font-bold mt-2">{product.price}</p>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="mt-4 inline-block bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600"
            >
              Order Now
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;