import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  className?: string;
}

export default function FinalCTA({ className = '' }: FinalCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const ctaButtonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightImageRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        ctaButtonRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'back.out(1.6)' },
        0.18
      );

      // SETTLE (30% - 70%)

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightImageRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className={`section-pinned bg-[#0B0D10] ${className}`}
    >
      {/* Left CTA Card */}
      <div
        ref={leftCardRef}
        className="absolute card-dark p-8 lg:p-12 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '18vh',
          width: '40vw',
          height: '64vh',
        }}
      >
        <h2
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(32px, 4vw, 64px)' }}
        >
          READY
          <br />
          TO SAVE?
        </h2>
        <p className="text-[#A7B0C8] mt-6 text-base lg:text-lg max-w-[90%]">
          Join 100+ teams using ClearCFO to cut waste and win back time.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <button
            ref={ctaButtonRef}
            className="btn-primary flex items-center gap-2 animate-pulse-subtle"
          >
            Start free
            <ArrowRight size={18} />
          </button>
          <button className="text-[#A7B0C8] hover:text-[#F5F7FF] transition-colors text-sm link-underline">
            Talk to sales
          </button>
        </div>
      </div>

      {/* Right Image Card */}
      <div
        ref={rightImageRef}
        className="absolute card-image"
        style={{
          left: '48vw',
          top: '18vh',
          width: '46vw',
          height: '64vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80"
          alt="Team high five"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.9) contrast(1.1)',
          }}
        />
      </div>
    </section>
  );
}
