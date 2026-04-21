import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../constants";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl glass rounded-full px-6 md:px-8 py-4 flex justify-between items-center transition-all">
      <Link to="/" className="flex items-center gap-2 group">
        <img 
          src="/images/Sithole_professional_logo.webp" 
          alt="SV SITHOLE Logo" 
          className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </Link>

      <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-400">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`hover:text-brand-gold transition-colors ${isActive(link.path) ? "text-brand-gold" : ""}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link 
          to="/contact" 
          className="bg-brand-gold text-black px-5 md:px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition shadow-lg shadow-brand-gold/20"
        >
          Consult
        </Link>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="md:hidden text-white hover:text-brand-gold transition-colors"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/98 flex flex-col items-center justify-center gap-8 md:hidden backdrop-blur-xl animate-in fade-in duration-300">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white">
            <X size={32} />
          </button>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`text-2xl font-display font-bold tracking-[0.2em] uppercase transition-colors ${isActive(link.path) ? "text-brand-gold" : "text-white"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
