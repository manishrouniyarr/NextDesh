import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "py-3 bg-white/90 backdrop-blur-md shadow-sm" : "py-5 bg-transparent"
    }`}>
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center space-x-2">
            <div className="bg-brand-blue text-white font-bold text-lg w-8 h-8 rounded-lg flex items-center justify-center">
              N
            </div>
            <span className="font-bold text-xl">NextDesh</span>
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              <a href="#features" className="text-gray-700 hover:text-brand-blue transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-brand-blue transition-colors">How it Works</a>
              <a href="#testimonials" className="text-gray-700 hover:text-brand-blue transition-colors">Testimonials</a>
            </div>
            
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 right-0 border-t border-gray-100">
          <div className="container px-4 mx-auto py-4">
            <div className="flex flex-col space-y-4">
              <a 
                href="#features" 
                className="py-2 text-gray-700 hover:text-brand-blue transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="py-2 text-gray-700 hover:text-brand-blue transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                How it Works
              </a>
              <a 
                href="#testimonials" 
                className="py-2 text-gray-700 hover:text-brand-blue transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimonials
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
