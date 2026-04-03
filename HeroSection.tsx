import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Load animation (on mount)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Left photo card
      tl.fromTo(
        leftCardRef.current,
        { x: '-12vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7 },
        0
      );

      // Right content card
      tl.fromTo(
        rightCardRef.current,
        { x: '12vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.65 },
        0.15
      );

      // Headline words
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.04 },
          0.35
        );
      }

      // Body + CTA
      tl.fromTo(
        bodyRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        0.55
      );

      tl.fromTo(
        ctaRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        0.65
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll animation (exit only)
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back
            gsap.set([leftCardRef.current, rightCardRef.current], {
              x: 0,
              opacity: 1,
            });
            gsap.set(ctaRef.current, { y: 0, opacity: 1 });
          },
        },
      });

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-28vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, opacity: 1 },
        { x: '28vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.78
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`section-pinned bg-[#0B0D10] ${className}`}
    >
      {/* Vignette */}
      <div className="vignette" />

      {/* Left Photo Card */}
      <div
        ref={leftCardRef}
        className="absolute card-image"
        style={{
          left: '6vw',
          top: '18vh',
          width: '42vw',
          height: '64vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80"
          alt="Night city"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.9) contrast(1.1)',
          }}
        />
      </div>

      {/* Right Content Card */}
      <div
        ref={rightCardRef}
        className="absolute card-dark flex flex-col justify-center px-8 lg:px-12"
        style={{
          left: '54vw',
          top: '18vh',
          width: '40vw',
          height: '64vh',
        }}
      >
        {/* Micro Label */}
        <span className="micro-label mb-6">AI-POWERED FINANCE</span>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-bold text-[#F5F7FF] uppercase leading-[0.92] tracking-[-0.02em]"
          style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
        >
          <span className="word inline-block">YOUR</span>{' '}
          <span className="word inline-block">AI</span>{' '}
          <span className="word inline-block">CFO</span>
        </h1>

        <p
          className="font-display font-medium text-mint mt-2"
          style={{ fontSize: 'clamp(18px, 2vw, 28px)' }}
        >
          Save thousands every month.
        </p>

        {/* Body */}
        <div ref={bodyRef} className="mt-8 max-w-[30vw]">
          <p className="text-[#A7B0C8] text-base lg:text-lg leading-relaxed">
            ClearCFO connects to your bank, finds hidden fees, cancels unused
            subscriptions, and drafts chargeback disputes—in minutes, not days.
          </p>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => scrollToSection('cta')}
            className="btn-primary flex items-center gap-2"
          >
            Start free
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="text-[#A7B0C8] hover:text-[#F5F7FF] transition-colors text-sm link-underline"
          >
            See how it works
          </button>
        </div>
      </div>
    </section>
  );
}
