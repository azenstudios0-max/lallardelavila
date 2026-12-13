import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  isVisible: boolean;
}

export default function Header({ isVisible }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleScroll = () => {
      setIsMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 0);
  };

  const menuItems = [
    { label: "Historia", id: "history" },
    { label: "Carta", id: "menu" },
    { label: "Tradición", id: "tradition" },
    { label: "Contacto", id: "contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-transparent"
    >
      <div className="w-full px-4 sm:px-6 py-0 sm:py-1 flex items-start justify-between">
        {/* Logo */}
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fc504282da2df442497c70d8fa0d096ea?format=webp&width=3840&height=5760"
          alt="La Llar de la Vila"
          className={`h-48 sm:h-72 md:h-[400px] w-auto -mt-10 sm:-mt-16 md:-mt-24 transition-all duration-500 ${isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        />

        {/* Hamburger Menu */}
        <div className={`relative mr-4 sm:mr-8 md:mr-32 mt-8 sm:mt-12 md:mt-20 transition-all duration-500 ${isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="transition-all duration-500"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-white" />
            ) : (
              <Menu className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-white" />
            )}
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <nav className="absolute right-0 top-full mt-2 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg py-2 px-1 sm:py-3 sm:px-2 min-w-max animate-in fade-in slide-in-from-top-2 duration-200">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-gray-800 hover:bg-gray-100 transition-colors"
                  style={{ fontFamily: "Higuen Serif" }}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
