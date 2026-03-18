import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Instagram, Phone } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Cardápio', href: '#cardapio' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Dúvidas', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#FFFDF9]/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center group">
            <div className="w-48 h-16 rounded-lg overflow-hidden flex items-center justify-center transform transition-transform group-hover:scale-105 shadow-sm bg-white">
              <img 
                src="/logo_cozinhadaisa.jpg" 
                alt="Logo Cozinha da Isa" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-600 hover:text-red-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="https://instagram.com/cozinhadaisameller/" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-red-600 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/5544998878047"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-red-700 transition-colors shadow-sm shadow-red-600/20"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-full left-0 right-0 bg-[#FFFDF9] border-t border-stone-100 shadow-lg py-4 px-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-stone-600 font-medium py-2 border-b border-stone-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-2">
            <a
              href="https://wa.me/5544998878047"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex justify-center items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-xl font-medium"
            >
              <Phone className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
            <a href="https://instagram.com/cozinhadaisameller/" target="_blank" rel="noopener noreferrer" className="p-3 bg-stone-100 rounded-xl text-stone-600">
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
