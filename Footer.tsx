import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Twitter, Linkedin, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 1,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  const footerLinks = {
    Product: ['Features', 'Pricing', 'Security', 'Integrations'],
    Company: ['About', 'Careers', 'Contact'],
    Legal: ['Privacy', 'Terms', 'Cookies'],
  };

  return (
    <footer
      ref={footerRef}
      className={`relative bg-[#0B0D10] py-16 lg:py-20 border-t border-white/5 ${className}`}
    >
      <div ref={contentRef} className="px-6 lg:px-[6vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="font-display text-2xl font-bold text-[#F5F7FF]">
              ClearCFO
            </a>
            <p className="text-[#A7B0C8] mt-4 text-sm max-w-xs">
              Your AI CFO — Save thousands every month.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A7B0C8] hover:text-[#F5F7FF] hover:bg-white/10 transition-all"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A7B0C8] hover:text-[#F5F7FF] hover:bg-white/10 transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A7B0C8] hover:text-[#F5F7FF] hover:bg-white/10 transition-all"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-medium text-[#F5F7FF] mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#A7B0C8] text-sm hover:text-[#F5F7FF] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A7B0C8] text-sm">
            © 2026 ClearCFO. All rights reserved.
          </p>
          <p className="text-[#A7B0C8] text-xs">
            Made with care for small businesses everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
