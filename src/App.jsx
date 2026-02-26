import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import Gallery from "./components/Gallery.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="bg-pink-50 text-gray-800">
      <Navbar />
      <Hero />
      <Products />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;