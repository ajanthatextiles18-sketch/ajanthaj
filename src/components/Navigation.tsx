import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from "../assets/logo.png";


interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Contact', page: 'contact' }
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-2xl font-bold text-gradient flex items-center gap-2"
        >
          <img
  src={Logo}
  alt="Ajantha Textiles Logo"
  className="h-20 w-auto"
/>

<span className="flex flex-col sm:inline-flex leading-tight">
  <span className="font-semibold">Ajantha Textiles</span>
  <span className="text-sm sm:block sm:ml-2 text-gray-600">
    Since 1947
  </span>
</span>


        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              className={`text-lg font-semibold transition-colors ${
                currentPage === link.page
                  ? 'text-maroon'
                  : 'text-gray-600 hover:text-maroon'
              }`}
              style={{
                color: currentPage === link.page ? '#8B3A3A' : undefined
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-secondary"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-pink-100 rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-pink-200 py-4 px-6 space-y-4 animate-slide-in-up">
          {links.map(link => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              className={`block w-full text-left text-lg font-semibold py-2 px-4 rounded-lg transition-colors ${
                currentPage === link.page
                  ? 'bg-pink-100 text-maroon'
                  : 'text-gray-600 hover:bg-pink-50'
              }`}
              style={{
                color: currentPage === link.page ? '#8B3A3A' : undefined
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full btn-secondary text-center"
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}
