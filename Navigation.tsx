import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 lg:px-12 py-5">
          {/* Logo */}
          <a href="#" className="font-display text-xl font-bold text-[#F5F7FF]">
            ClearCFO
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-sm text-[#A7B0C8] hover:text-[#F5F7FF] transition-colors"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-sm text-[#A7B0C8] hover:text-[#F5F7FF] transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm text-[#A7B0C8] hover:text-[#F5F7FF] transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('login')}
              className="text-sm text-[#A7B0C8] hover:text-[#F5F7FF] transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => scrollToSection('cta')}
              className="btn-primary text-sm"
            >
              Start free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#F5F7FF]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[999] bg-[#0B0D10]/98 backdrop-blur-lg md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-2xl font-display text-[#F5F7FF]"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-2xl font-display text-[#F5F7FF]"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-2xl font-display text-[#F5F7FF]"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('login')}
              className="text-2xl font-display text-[#F5F7FF]"
            >
              Login
            </button>
            <button
              onClick={() => scrollToSection('cta')}
              className="btn-primary text-lg mt-4"
            >
              Start free
            </button>
          </div>
        </div>
      )}
    </>
  );
}
