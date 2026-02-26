import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 text-center px-6">
      <h2 className="text-3xl font-bold text-pink-600 mb-6">
        Contact Us
      </h2>
      <p className="mb-6">
        Want a custom design? Let's create something special 💖
      </p>
      <a
        href="https://wa.me/917983002737"
        className="bg-green-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-green-600"
      >
        Chat on WhatsApp
      </a>
    </section>
  );
};

export default Contact;