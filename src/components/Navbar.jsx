import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-pink-600">CharmDezora</h1>
      <div className="space-x-6 font-medium hidden md:block">
        <a href="#products" className="hover:text-pink-500">Products</a>
        <a href="#gallery" className="hover:text-pink-500">Gallery</a>
        <a href="#contact" className="hover:text-pink-500">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;